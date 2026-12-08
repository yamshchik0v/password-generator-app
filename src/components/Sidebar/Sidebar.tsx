import styles from './Sidebar.module.css'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { toggleTheme } from '../../features/themeSlice'
import { RootState } from '../../app/store'
import Paper from '@mui/material/Paper'
import IconButton from '@mui/material/IconButton'
import DarkMode from '@mui/icons-material/DarkMode'
import LightMode from '@mui/icons-material/LightMode'

const Sidebar = () => {
  const dispatch = useAppDispatch()
  const handlerThemeSwitch = () => {
    dispatch(toggleTheme())
  }
  const theme = useAppSelector((state: RootState) => state.theme)
  return (
      <Paper className={styles.aside} component='aside'>
          <IconButton aria-label='theme' onClick={handlerThemeSwitch} color='inherit' className={styles.copyButton}>
            {theme.mode === 'dark' ? <LightMode /> : <DarkMode />}
          </IconButton>
      </Paper>
  )
}

export default Sidebar
