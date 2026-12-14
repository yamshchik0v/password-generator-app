import Sidebar from '../../components/Sidebar/Sidebar'
import ConfigurationSection from './configuration/ConfigurationSection'
import PaperSection from '../../components/Paper/PaperSection'
import Box from '@mui/material/Box'
import GenerateBar from './bar/GenerateBar'
import PasswordGuide from './guide/PasswordGuide'
import PasswordAssessment from './assessment/PasswordAssessment'
import GeneratorBenefits from './benefits/GeneratorBenefits'
import styles from './generator.module.css'
import { Copyright } from '../../components/UI/copyright/Copyright'
import { useEffect, useRef, useState } from 'react'
import { useStore } from 'react-redux'
import type { RootState } from '../../app/store'
import { selectConfiguration, selectIsAllSymbolsDisabled } from '../../features/selectors'
import generatePassword from '../../utils/password/generatePassword'

const lengthDebounceMs = 300

function generateFromState(state: RootState) {
  if (selectIsAllSymbolsDisabled(state)) return null

  return generatePassword(selectConfiguration(state)).password
}

export const Generator = () => {
  const store = useStore<RootState>()
  const [password, setPassword] = useState(() => generateFromState(store.getState()) ?? '')
  const generationTimer = useRef<number | undefined>(undefined)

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
      <Box component='main' className={styles.columns}>
        <PaperSection label='Генератор паролей'>
          <GenerateBar password={password} onPasswordChange={handlePasswordChange} onGenerate={handleGenerate} />
          <ConfigurationSection onLengthChange={scheduleGeneration} onGenerate={handleGenerate} />
        </PaperSection>
        <PaperSection component='aside' className={styles.assessment} label='Оценка пароля'>
          <PasswordAssessment password={password} />
        </PaperSection>
        <PaperSection className={styles.fullWidth} label='Гайд по паролям'>
          <PasswordGuide />
        </PaperSection>
        <PaperSection className={styles.fullWidth} label='Преимущества генератора'>
          <GeneratorBenefits />
        </PaperSection>
      </Box>
      <Copyright />
      <Sidebar />
    </Box>
  )
}
