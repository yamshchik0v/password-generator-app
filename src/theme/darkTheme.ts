import { createTheme } from '@mui/material'

export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#2e9c88',
    },
    secondary: {
      main: '#9c2e42'
    },
    text: {
      primary: '#ffffff',
      secondary: '#ffffff'
    },
    background: {
      paper: '#4a4a4a',
      default: '#333333'
    },
  },
})