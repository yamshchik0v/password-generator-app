import { createTheme } from '@mui/material'

export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#2e9c88',
    },
    secondary: {
      main: '#9c2e42'
    },
    text: {
      primary: '#000000',
      secondary: '#333333',
    },
    background: {
      paper: '#eeeeee',
      default: '#ffffff'
    },
  },
  typography: {
  },
})
