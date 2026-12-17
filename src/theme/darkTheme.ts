import { createTheme } from '@mui/material'

const tooltipBackground = '#e5e5e5'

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
  components: {
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundColor: '#535353',
          backgroundImage: 'none',
          colorScheme: 'dark',
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: { backgroundColor: tooltipBackground, color: '#232323' },
        arrow: { color: tooltipBackground },
      },
    },
  },
})
