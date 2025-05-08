import { SnackbarProps } from '@mui/material/Snackbar';

export interface INotificationComponent extends SnackbarProps {
    setNotification: (value: boolean) => void
    isError: boolean
    message: string
  }