import React, { RefObject, useState } from 'react'
import OutlinedInput from '@mui/material/OutlinedInput'
import copyToClipboard from '../../../utils/copyToClipboard'
import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import CachedIcon from '@mui/icons-material/Cached';
import { Box, IconButton, Snackbar } from '@mui/material'
import { selectIsAllSymbolsDisabled } from '../../../features/selectors'
import { useAppSelector } from '../../../app/hooks'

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
  const [copyMessage, setCopyMessage] = useState<string | null>(null)
  const isConfigurationDisabled: boolean = useAppSelector(selectIsAllSymbolsDisabled)

  async function handleCopy() {
    try {
      await copyToClipboard(value)
      setCopyMessage('Пароль скопирован')
    } catch {
      setCopyMessage('Не удалось скопировать пароль')
    }
  }
  return (
    <>
      <OutlinedInput
        id='passwordField'
        value={value}
        onChange={onChange}
        className={className}
        sx={{ height: 48 }}
        slotProps={{
          input: {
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
        open={copyMessage !== null}
        autoHideDuration={3000}
        onClose={() => setCopyMessage(null)}
        message={copyMessage}
      />
    </>
  )
}

export default TextFieldComponent
