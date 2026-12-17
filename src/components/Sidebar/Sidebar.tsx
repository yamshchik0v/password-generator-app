import { useState } from 'react'
import type { ReactNode } from 'react'
import styles from './Sidebar.module.css'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { toggleTheme } from '../../features/themeSlice'
import type { RootState } from '../../app/store'
import Paper from '@mui/material/Paper'
import IconButton from '@mui/material/IconButton'
import Tooltip from '@mui/material/Tooltip'
import type { TooltipProps } from '@mui/material/Tooltip'
import DarkMode from '@mui/icons-material/DarkMode'
import HelpOutline from '@mui/icons-material/HelpOutline'
import LightMode from '@mui/icons-material/LightMode'
import MenuBookOutlined from '@mui/icons-material/MenuBookOutlined'
import HelpDialog from '../HelpDialog/HelpDialog'
import PasswordRecommendationsDialog from '../PasswordRecommendationsDialog/PasswordRecommendationsDialog'

const tooltipSlotProps: TooltipProps['slotProps'] = {
  popper: { popperOptions: { strategy: 'fixed' } },
}

const guideSeenStorageKey = 'passwordRecommendationsSeen'

function readGuideSeen() {
  try {
    return localStorage.getItem(guideSeenStorageKey) === 'true'
  } catch {
    return false
  }
}

const Sidebar = ({ children }: { children: ReactNode }) => {
  const dispatch = useAppDispatch()
  const [activeDialog, setActiveDialog] = useState<'help' | 'recommendations' | null>(null)
  const [guideSeen, setGuideSeen] = useState(readGuideSeen)
  const handlerThemeSwitch = () => {
    dispatch(toggleTheme())
  }
  const isDark = useAppSelector((state: RootState) => state.theme.mode === 'dark')

  function openGuide() {
    setActiveDialog('recommendations')
    if (guideSeen) return

    setGuideSeen(true)
    try {
      localStorage.setItem(guideSeenStorageKey, 'true')
    } catch {
      // The guide stays marked as seen for the current page.
    }
  }

  return (
    <aside className={styles.aside} aria-label='Справка и настройки приложения'>
      <Paper className={styles.action}>
        <Tooltip
          title={isDark ? 'Включить светлую тему' : 'Включить тёмную тему'}
          placement='top-start'
          slotProps={tooltipSlotProps}
          describeChild
          arrow
        >
          <IconButton aria-label='Переключить тему' onClick={handlerThemeSwitch} color='inherit'>
            {isDark ? <LightMode /> : <DarkMode />}
          </IconButton>
        </Tooltip>
      </Paper>
      {children}
      <div className={styles.infoActions}>
        <Paper className={guideSeen ? styles.action : `${styles.action} ${styles.guideUnseen}`}>
          <Tooltip title='Рекомендации по паролям' placement='top-end' slotProps={tooltipSlotProps} arrow>
            <IconButton
              aria-label='Рекомендации по паролям'
              aria-haspopup='dialog'
              onClick={openGuide}
              color='inherit'
            >
              <MenuBookOutlined />
            </IconButton>
          </Tooltip>
        </Paper>
        <Paper className={styles.action}>
          <Tooltip title='Справка по приложению' placement='top-end' slotProps={tooltipSlotProps} arrow>
            <IconButton
              aria-label='Справка по приложению'
              aria-haspopup='dialog'
              onClick={() => setActiveDialog('help')}
              color='inherit'
            >
              <HelpOutline />
            </IconButton>
          </Tooltip>
        </Paper>
      </div>
      <PasswordRecommendationsDialog open={activeDialog === 'recommendations'} onClose={() => setActiveDialog(null)} />
      <HelpDialog open={activeDialog === 'help'} onClose={() => setActiveDialog(null)} />
    </aside>
  )
}

export default Sidebar
