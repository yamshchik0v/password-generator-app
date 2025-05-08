import Snackbar from '@mui/material/Snackbar'
import Alert from '@mui/material/Alert'
import Close from '@mui/icons-material/Close'
import IconButtonComponent from '../../iconButtonWithNotification/IconButtonComponent'
import { INotificationComponent } from '../types'


const AlertComponent = ({ setNotification, message, ...rest }: INotificationComponent) => {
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
    >
      <Alert onClose={handleClose} severity='error' variant='filled' sx={{ width: '100%' }}>
        {message}
      </Alert>
    </Snackbar>
  )
}

export default AlertComponent
