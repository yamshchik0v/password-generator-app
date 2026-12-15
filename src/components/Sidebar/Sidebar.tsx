import { Fragment, useState } from 'react'
import styles from './Sidebar.module.css'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { toggleTheme } from '../../features/themeSlice'
import type { RootState } from '../../app/store'
import Paper from '@mui/material/Paper'
import IconButton from '@mui/material/IconButton'
import DarkMode from '@mui/icons-material/DarkMode'
import HelpOutline from '@mui/icons-material/HelpOutline'
import LightMode from '@mui/icons-material/LightMode'
import { passwordShortcuts } from '../../utils/password/passwordShortcuts'
import KeyboardShortcut from '../UI/keyboard/KeyboardShortcut'
import HelpDialog from '../HelpDialog/HelpDialog'

const Sidebar = () => {
  const dispatch = useAppDispatch()
  const [helpOpen, setHelpOpen] = useState(false)
  const handlerThemeSwitch = () => {
    dispatch(toggleTheme())
  }
  const theme = useAppSelector((state: RootState) => state.theme)
  return (
    <aside className={styles.aside} aria-label='Справка и настройки приложения'>
      <Paper className={styles.shortcuts} id='password-shortcuts' role='group' aria-label='Горячие клавиши'>
        {[passwordShortcuts.generate, passwordShortcuts.copy].map(({ keys, label }) => (
          <Fragment key={label}>
            <KeyboardShortcut keys={keys} />
            <span>{label}</span>
          </Fragment>
        ))}
      </Paper>
      <Paper className={styles.action} sx={{ borderRadius: '50%' }}>
        <IconButton
          aria-label='Справка по приложению'
          aria-haspopup='dialog'
          onClick={() => setHelpOpen(true)}
          color='inherit'
        >
          <HelpOutline />
        </IconButton>
      </Paper>
      <Paper className={styles.action} sx={{ borderRadius: '50%' }}>
        <IconButton aria-label='Переключить тему' onClick={handlerThemeSwitch} color='inherit'>
          {theme.mode === 'dark' ? <LightMode /> : <DarkMode />}
        </IconButton>
      </Paper>
      <HelpDialog open={helpOpen} onClose={() => setHelpOpen(false)} />
    </aside>
  )
}

export default Sidebar
