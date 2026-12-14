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
import type { pwConfiguration } from '../../utils/password/types'

const lengthDebounceMs = 300

export const Generator = () => {
  const [{ password, generationConfiguration }, setPassword] = useState<{
    password: string
    generationConfiguration: pwConfiguration | null
  }>({ password: '', generationConfiguration: null })
  const store = useStore<RootState>()
  const generationTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    return () => window.clearTimeout(generationTimer.current)
  }, [])

  function handleGenerate() {
    window.clearTimeout(generationTimer.current)
    const state = store.getState()
    if (!selectIsAllSymbolsDisabled(state)) {
      const configuration = selectConfiguration(state)
      setPassword({ password: generatePassword(configuration).password, generationConfiguration: configuration })
    }
  }

  function scheduleGeneration() {
    window.clearTimeout(generationTimer.current)
    generationTimer.current = window.setTimeout(handleGenerate, lengthDebounceMs)
  }

  function handlePasswordChange(value: string) {
    window.clearTimeout(generationTimer.current)
    setPassword({ password: value, generationConfiguration: null })
  }

  return (
    <Box className={styles.page}>
      <Box component='main' className={styles.columns}>
        <PaperSection label='Генератор паролей'>
          <GenerateBar password={password} onPasswordChange={handlePasswordChange} onGenerate={handleGenerate} />
          <ConfigurationSection onLengthChange={scheduleGeneration} onGenerate={handleGenerate} />
        </PaperSection>
        <PaperSection component='aside' className={styles.assessment} label='Оценка пароля'>
          <PasswordAssessment password={password} generationConfiguration={generationConfiguration} />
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
