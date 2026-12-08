import { useState, useEffect, useRef } from 'react'
import TextFieldComponent from '../../../components/UI/textfield/TextFieldComponent'
import { Box, Button } from '@mui/material'
import { useAppDispatch, useAppSelector } from '../../../app/hooks'
import { selectIsAllSymbolsDisabled } from '../../../features/selectors'
import passwordGenerator from '../../../utils/passwordGenerator'
import { addToHistory } from '../../../features/historySlice'
import { RootState } from '../../../app/store'
import styles from './generateBar.module.css'

const GenerateBar = () => {
  const [passwordString, setPasswordString] = useState<string>('')
  const isConfigurationDisabled: boolean = useAppSelector(selectIsAllSymbolsDisabled)
  const configuration = useAppSelector((state: RootState) => state.configuration)
  const dispatch = useAppDispatch()
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const handleUserKeyDown = (e: KeyboardEvent) => {
      const active = document.activeElement as HTMLElement | null
      if (active && (active.tagName === 'INPUT' || active.isContentEditable)) return
      if (!e.ctrlKey && !e.altKey && !e.metaKey) inputRef.current?.focus()
    }
    window.addEventListener('keydown', handleUserKeyDown)
    return () => window.removeEventListener('keydown', handleUserKeyDown)
  }, [])

  function textFieldOnChange(e: React.ChangeEvent<HTMLInputElement>) {
    setPasswordString(e.target.value)
  }

  function handleGenerate() {
    const newPassword = passwordGenerator(configuration)
    setPasswordString(newPassword.password)
    dispatch(addToHistory(newPassword))
  }

  return (
    <Box className={styles.container}>
      <TextFieldComponent
        inputRef={inputRef}
        onChange={textFieldOnChange}
        value={passwordString}
        className={styles.textField}
      />
      <Button
        className={styles.generateButton}
        variant='contained'
        onClick={handleGenerate}
        disabled={isConfigurationDisabled}
        disableElevation={true}
      >
        New
      </Button>
    </Box>
  )
}

export default GenerateBar
