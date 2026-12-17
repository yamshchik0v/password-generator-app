import { INotificationComponent } from './types'
import Close from '@mui/icons-material/Close'
import { IconButton } from '@mui/material'
import Snackbar from '@mui/material/Snackbar'

export const NotificationComponent = ({ setNotification, message, isError, ...rest }: INotificationComponent) => {
  const handleClose = () => {
    setNotification(false)
  }

  const action = (
    <IconButton size='small' aria-label='Close' onClick={handleClose} color='inherit'>
      <Close fontSize='small' />
    </IconButton>
  )

  return (
    <Snackbar
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      onClose={handleClose}
      action={action}
      {...rest}
      message={message}
      autoHideDuration={4000}
    >
    </Snackbar>
  )
}
export const showNotification = ({ setNotification, message, isError, ...rest }: INotificationComponent) => {
  return (
    <NotificationComponent
      isError
      message={message}
      setNotification={setNotification}
      {...rest}
    />
  )
}
