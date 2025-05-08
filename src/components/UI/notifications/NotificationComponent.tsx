import { INotificationComponent } from './types'
import IconButtonComponent from '../iconButtonWithNotification/IconButtonComponent'
import Close from '@mui/icons-material/Close'
import Snackbar from '@mui/material/Snackbar'

const NotificationComponent = ({ setNotification, message, isError, ...rest }: INotificationComponent) => {
  const handleClose = () => {
    setNotification(false)
  }

  const action = (
    <IconButtonComponent size='small' aria-label='Close' onClick={handleClose} color='inherit'>
      <Close fontSize='small' />
    </IconButtonComponent>
  )

  return (
    <Snackbar
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      onClose={handleClose}
      action={action}
      {...rest}
      message={message}
      autoHideDuration={4000}
    >
    </Snackbar>
  )
}

export default NotificationComponent
