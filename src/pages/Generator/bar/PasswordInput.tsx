import { useCallback, useEffect, useRef, useState } from 'react'
import type { ChangeEvent, ClipboardEvent, KeyboardEvent as ReactKeyboardEvent } from 'react'
import OutlinedInput from '@mui/material/OutlinedInput'
import copyToClipboard from '../../../utils/copyToClipboard'
import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import CachedIcon from '@mui/icons-material/Cached'
import { Box, IconButton, Snackbar, Tooltip } from '@mui/material'
import KeyboardShortcut from '../../../components/UI/keyboard/KeyboardShortcut'
import { selectIsAllSymbolsDisabled } from '../../../features/selectors'
import { useAppSelector } from '../../../app/hooks'
import { hasOnlyPasswordCharacters, passwordCharacters } from '../../../utils/password/passwordCharacters'
import { passwordShortcuts } from '../../../utils/password/passwordShortcuts'

const invalidCharactersMessage = `Допустимы только латинские буквы, цифры и спецсимволы: ${passwordCharacters.specialCharacters}`
const { copy: copyShortcut, generate: generateShortcut } = passwordShortcuts

interface PasswordInputProps {
  onChange: (value: string) => void
  value: string
  className: string
  handleGenerate: () => void
}

function getPasswordFontSize(length: number): number {
  if (length === 0) return 16

  const clampedLength = Math.min(36, Math.max(8, length))
  return 24 - ((clampedLength - 8) * 10) / 28
}

const PasswordInput = ({ onChange, value, className, handleGenerate }: PasswordInputProps) => {
  const [message, setMessage] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const isConfigurationDisabled: boolean = useAppSelector(selectIsAllSymbolsDisabled)

  const updatePassword = useCallback((nextValue: string) => {
    setMessage((current) => current === invalidCharactersMessage ? null : current)
    onChange(nextValue)
  }, [onChange])

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    if (!hasOnlyPasswordCharacters(event.target.value)) {
      setMessage(invalidCharactersMessage)
      return
    }
    updatePassword(event.target.value)
  }

  function handlePaste(event: ClipboardEvent<HTMLInputElement>) {
    if (!hasOnlyPasswordCharacters(event.clipboardData.getData('text/plain'))) {
      event.preventDefault()
      setMessage(invalidCharactersMessage)
    }
  }

  function handleInputKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key !== 'Enter' || event.nativeEvent.isComposing) return

    event.preventDefault()
    if (!event.repeat && !isConfigurationDisabled) handleGenerate()
  }

  const handleCopy = useCallback(async () => {
    try {
      await copyToClipboard(value)
      setMessage('Пароль скопирован')
    } catch {
      setMessage('Не удалось скопировать пароль')
    }
  }, [value])

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.isComposing || event.ctrlKey || event.metaKey || event.altKey) return

      const target = event.target
      if (target instanceof HTMLElement && target.closest('[role=dialog]')) return

      if (event.key === ' ') {
        event.preventDefault()
        if (event.repeat) return

        if (event.shiftKey) {
          if (value) void handleCopy()
        } else if (!isConfigurationDisabled) {
          handleGenerate()
        }
        return
      }

      if (event.key.length !== 1) return

      if (target instanceof HTMLElement && (target.isContentEditable ||
        target.closest('input:not([type=checkbox]):not([type=radio]), textarea, select'))) return

      if (!hasOnlyPasswordCharacters(event.key)) {
        event.preventDefault()
        setMessage(invalidCharactersMessage)
        return
      }

      const input = inputRef.current
      if (!input) return

      event.preventDefault()
      input.focus()
      input.setSelectionRange(value.length, value.length)
      updatePassword(value + event.key)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleCopy, handleGenerate, isConfigurationDisabled, updatePassword, value])

  return (
    <Box
      role='group'
      aria-label='Действия с паролем'
      aria-describedby='password-shortcuts'
      sx={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
      }}
    >
      <OutlinedInput
        id='passwordField'
        inputRef={inputRef}
        value={value}
        onChange={handleChange}
        className={className}
        sx={{ height: 48 }}
        slotProps={{
          input: {
            'aria-label': 'Пароль',
            'aria-keyshortcuts': 'Enter',
            onKeyDown: handleInputKeyDown,
            onPaste: handlePaste,
            style: {
              fontFamily: 'ui-monospace, SFMono-Regular, Consolas, monospace',
              fontSize: getPasswordFontSize(value.length),
              lineHeight: '28px',
              height: 28,
            },
          },
        }}
        endAdornment={
          <Box sx={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: 0 }}>
            <Tooltip title={<>{copyShortcut.label} <KeyboardShortcut keys={copyShortcut.keys} /></>} describeChild arrow>
              <Box component='span' sx={{ display: 'inline-flex' }}>
                <IconButton
                  aria-label='Скопировать пароль'
                  aria-keyshortcuts={copyShortcut.keys.join('+')}
                  onClick={handleCopy}
                  disabled={value === ''}
                >
                  <ContentCopyIcon />
                </IconButton>
              </Box>
            </Tooltip>
            <Tooltip title={<>{generateShortcut.label} <KeyboardShortcut keys={generateShortcut.keys} /></>} describeChild arrow>
              <Box component='span' sx={{ display: 'inline-flex' }}>
                <IconButton
                  aria-label='Сгенерировать пароль'
                  aria-keyshortcuts={generateShortcut.keys.join('+')}
                  onClick={handleGenerate}
                  disabled={isConfigurationDisabled}
                >
                  <CachedIcon color='primary' />
                </IconButton>
              </Box>
            </Tooltip>
          </Box>
        }
        color='primary'
      />
      <Snackbar
        key={message}
        open={message !== null}
        autoHideDuration={3000}
        onClose={() => setMessage(null)}
        message={message}
      />
    </Box>
  )
}

export default PasswordInput
