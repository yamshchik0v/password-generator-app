import React, {RefObject, useState} from 'react'
import OutlinedInput from '@mui/material/OutlinedInput'
import copyToClipboard from '../../../utils/copyToClipboard'
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { IconButton, Snackbar } from '@mui/material';

interface ITextFieldComponentProps {
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  value: string
  inputRef: RefObject<HTMLInputElement>
  className: string
}


const TextFieldComponent = ({ onChange, value, inputRef, className }: ITextFieldComponentProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(false)
  function handleClick(value: string) {
    copyToClipboard(value)
    setIsOpen(true)
  }
  return (
    <>
      <OutlinedInput
        id='passwordField'
        value={value}
        onChange={onChange}
        className={className}
        endAdornment={<IconButton disableTouchRipple onClick={() => handleClick(value)}><ContentCopyIcon/></IconButton>}
        inputRef={inputRef}
        color='primary'
      />
      <Snackbar
      open={isOpen}
      autoHideDuration={4000}
      onClose={() => setIsOpen(false)}
      message="Password copied!"
    /></>
  )
}

export default TextFieldComponent
