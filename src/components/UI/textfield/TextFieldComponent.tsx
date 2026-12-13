import React, { RefObject, useState } from 'react'
import OutlinedInput from '@mui/material/OutlinedInput'
import copyToClipboard from '../../../utils/copyToClipboard'
import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import CachedIcon from '@mui/icons-material/Cached';
import { Box, IconButton, Snackbar } from '@mui/material'
import { selectIsAllSymbolsDisabled } from '../../../features/selectors'
import { useAppSelector } from '../../../app/hooks'
import { hasOnlyPasswordCharacters, passwordCharacters } from '../../../utils/passwordCharacters'

const invalidCharactersMessage = `Допустимы только латинские буквы, цифры и спецсимволы: ${passwordCharacters.specialCharacters}`

interface ITextFieldComponentProps {
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  value: string
  inputRef: RefObject<HTMLInputElement>
  className: string
  handleGenerate: () => void
}

function getPasswordFontSize(length: number): number {
  if (length === 0) return 16

  const clampedLength = Math.min(36, Math.max(8, length))
  return 24 - ((clampedLength - 8) * 10) / 28
}

const TextFieldComponent = ({ onChange, value, inputRef, className, handleGenerate,  }: ITextFieldComponentProps) => {
  const [message, setMessage] = useState<string | null>(null)
  const isConfigurationDisabled: boolean = useAppSelector(selectIsAllSymbolsDisabled)

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    if (!hasOnlyPasswordCharacters(event.target.value)) {
      setMessage(invalidCharactersMessage)
      return
    }
    if (message === invalidCharactersMessage) setMessage(null)
    onChange(event)
  }

  function handlePaste(event: React.ClipboardEvent<HTMLInputElement>) {
    if (!hasOnlyPasswordCharacters(event.clipboardData.getData('text/plain'))) {
      event.preventDefault()
      setMessage(invalidCharactersMessage)
    }
  }

  async function handleCopy() {
    try {
      await copyToClipboard(value)
      setMessage('Пароль скопирован')
    } catch {
      setMessage('Не удалось скопировать пароль')
    }
  }
  return (
    <>
      <OutlinedInput
        id='passwordField'
        value={value}
        onChange={handleChange}
        className={className}
        sx={{ height: 48 }}
        slotProps={{
          input: {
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
            <IconButton aria-label='Скопировать пароль' disableTouchRipple onClick={handleCopy} disabled={value === ''}>
              <ContentCopyIcon />
            </IconButton>
            <IconButton disableTouchRipple onClick={handleGenerate} disabled={isConfigurationDisabled}>
              <CachedIcon color='primary'/>
            </IconButton>
          </Box>
        }
        inputRef={inputRef}
        color='primary'
      />
      <Snackbar
        key={message}
        open={message !== null}
        autoHideDuration={3000}
        onClose={() => setMessage(null)}
        message={message}
      />
    </>
  )
}

export default TextFieldComponent
