import Snackbar from '@mui/material/Snackbar'
import Close from '@mui/icons-material/Close'
import IconButtonComponent from '../../iconButtonWithNotification/IconButtonComponent'
import { INotificationComponent } from '../types'


const SnackbarComponent = ({ setNotification, message, ...rest }: INotificationComponent) => {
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
    />
  )
}

export default SnackbarComponent
