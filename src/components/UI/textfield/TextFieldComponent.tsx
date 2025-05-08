import React, { useState } from 'react'
import copyToClipboard from '../../../helpers/copyToClipboard/copyToClipboard'

import OutlinedInput from '@mui/material/OutlinedInput'
import NotificationComponent from '../notifications/NotificationComponent'
import IconButtonComponent from '../iconButtonWithNotification/IconButtonComponent'
import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import {INotificationComponent} from '../notifications/types'

interface ITextFieldComponentProps {
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  value: string
}


const TextFieldComponent = ({ onChange, value }: ITextFieldComponentProps) => {
  const [message, setMessage] = useState<string>('Copied to clipboard!')
  const [isNotificationOpen, setIsNotificationOpen] = useState<boolean>(false)
  const [isErrorNotification, setIsErrorNotification] = useState<boolean>(false)
  const onNotification = (isOpen: boolean) => {
    setIsNotificationOpen(isOpen)
  }
  function showNotification({ setNotification, message, isError, ...rest }: INotificationComponent) {
    return (<NotificationComponent isError={isErrorNotification} message={message} setNotification={onNotification} {...rest}/>)

  }

  const handleClick = async () => {
    // if (!value) {
    //   setIsErrorNotification(true)
    //   setMessage('Copying failed: Nothing to copy!')
    //   onNotification(true)
    //   return
    // }
    // try {
    //   await copyToClipboard(value)
    //   setIsErrorNotification(false)
    //   setMessage('Copied to clipboard!')
    //   onNotification(true)
    // } catch (error) {
    //   setIsErrorNotification(true)
    //   setMessage(error instanceof Error ? error.message : 'Copying failed!')
    //   onNotification(true)
    // }
  }

  return (
    <>
      <OutlinedInput
        id='passwordField'
        value={value}
        onChange={onChange}
        sx={{
          '& fieldset': { border: 'none' },
          textAlign: 'center',
          '& input': {
            textAlign: 'center',
            padding: '5px 7px',
          },
          flexGrow: 2,
          width: '100%',
        }}
        endAdornment={
          <IconButtonComponent
            onClick={handleClick}
            children={<ContentCopyIcon color={isNotificationOpen ? 'info' : 'action'} />}
          />
        }
      />
      {showNotification({
        open: isNotificationOpen,
        autoHideDuration: 3000,
        message: message,
        setNotification: onNotification,
        isError: isErrorNotification,
      })}
    </>
  )
}

export default TextFieldComponent
