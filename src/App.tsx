import { ThemeProvider, CssBaseline } from '@mui/material'
import './App.css'
import { Generator } from './pages/Generator/Generator'
import { useAppSelector } from './app/hooks'
import { RootState } from './app/store'
import { darkTheme, lightTheme } from './theme'


function App() {
  const mode = useAppSelector((state: RootState) => state.theme.mode)
  const theme = mode === 'light' ? lightTheme : darkTheme

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline/>
      <Generator />
    </ThemeProvider>
  )
}

export default App
