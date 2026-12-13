import Sidebar from '../../components/Sidebar/Sidebar'
import ConfigurationSection from './configuration/ConfigurationSection'
import PaperSection from '../../components/Paper/PaperSection'
import Box from '@mui/material/Box'
import GenerateBar from './bar/GenerateBar'
import PasswordGuide from './guide/PasswordGuide'
import GeneratorBenefits from './benefits/GeneratorBenefits'
import styles from './generator.module.css'
import { Copyright } from '../../components/UI/copyright/Copyright'
import { useEffect, useRef, useState } from 'react'
import { useStore } from 'react-redux'
import type { RootState } from '../../app/store'
import { selectConfiguration, selectIsAllSymbolsDisabled } from '../../features/selectors'
import generatePassword from '../../utils/generatePassword'

const lengthDebounceMs = 300

export const Generator = () => {
  const [password, setPassword] = useState('')
  const store = useStore<RootState>()
  const generationTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    return () => window.clearTimeout(generationTimer.current)
  }, [])

  function handleGenerate() {
    window.clearTimeout(generationTimer.current)
    const state = store.getState()
    if (!selectIsAllSymbolsDisabled(state)) {
      setPassword(generatePassword(selectConfiguration(state)).password)
    }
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
          <ConfigurationSection onLengthChange={scheduleGeneration} />
        </PaperSection>
        <PaperSection component='aside' label='Рекомендации по паролям' scrollable>
          <PasswordGuide password={password} />
        </PaperSection>
        <PaperSection className={styles.benefits} label='Преимущества генератора'>
          <GeneratorBenefits />
        </PaperSection>
      </Box>
      <Copyright />
      <Sidebar />
    </Box>
  )
}
