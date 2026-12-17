import Sidebar from '../../components/Sidebar/Sidebar'
import ShortcutHint from '../../components/Sidebar/ShortcutHint'
import ConfigurationSection from './configuration/ConfigurationSection'
import PaperSection from '../../components/Paper/PaperSection'
import Box from '@mui/material/Box'
import Snackbar from '@mui/material/Snackbar'
import GenerateBar from './bar/GenerateBar'
import PasswordAssessment from './assessment/PasswordAssessment'
import styles from './generator.module.css'
import Copyright from '../../components/UI/copyright/Copyright'
import { useEffect, useRef, useState } from 'react'
import { useStore } from 'react-redux'
import type { RootState } from '../../app/store'
import { selectConfiguration, selectIsAllSymbolsDisabled } from '../../features/selectors'
import generatePassword from '../../utils/password/generatePassword'
import { usePanelResizeAnimation } from './usePanelResizeAnimation'

const lengthDebounceMs = 300

function generateFromState(state: RootState) {
  if (selectIsAllSymbolsDisabled(state)) return null

  return generatePassword(selectConfiguration(state)).password
}

export const Generator = () => {
  const store = useStore<RootState>()
  const [password, setPassword] = useState(() => generateFromState(store.getState()) ?? '')
  const [message, setMessage] = useState<string | null>(null)
  const generationTimer = useRef<number | undefined>(undefined)
  const panelsRef = useRef<HTMLElement>(null)
  usePanelResizeAnimation(panelsRef)

  useEffect(() => {
    return () => window.clearTimeout(generationTimer.current)
  }, [])

  function handleGenerate() {
    window.clearTimeout(generationTimer.current)
    const generated = generateFromState(store.getState())
    if (generated !== null) setPassword(generated)
  }

  function scheduleGeneration() {
    window.clearTimeout(generationTimer.current)
    generationTimer.current = window.setTimeout(handleGenerate, lengthDebounceMs)
  }

  function handlePasswordChange(value: string) {
    window.clearTimeout(generationTimer.current)
    setPassword(value)
  }

  return (
    <Box className={styles.page}>
      <ShortcutHint />
      <Box className={styles.mainRegion}>
        <Box component='main' className={styles.columns} ref={panelsRef}>
          <PaperSection className={styles.generator} label='Генератор паролей'>
            <GenerateBar password={password} onPasswordChange={handlePasswordChange} onGenerate={handleGenerate} setMessage={setMessage} />
            <ConfigurationSection onLengthChange={scheduleGeneration} onGenerate={handleGenerate} />
          </PaperSection>
          <PaperSection component='aside' className={styles.assessment} label='Оценка пароля'>
            <PasswordAssessment password={password} />
          </PaperSection>
        </Box>
      </Box>
      <Box className={styles.bottomDock}>
        <Sidebar>
          <div className={styles.notificationSlot}>
            <Snackbar
              anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
              className={styles.notification}
              key={message}
              open={message !== null}
              autoHideDuration={3000}
              onClose={() => setMessage(null)}
              message={message}
            />
          </div>
        </Sidebar>
        <Box className={styles.footer} bgcolor='background.default'>
          <Copyright component='footer' />
        </Box>
      </Box>
    </Box>
  )
}
