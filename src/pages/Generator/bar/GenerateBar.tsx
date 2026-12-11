import { useEffect, useRef } from 'react'
import TextFieldComponent from '../../../components/UI/textfield/TextFieldComponent'
import Box from '@mui/material/Box'
import styles from './generateBar.module.css'

interface GenerateBarProps {
  password: string
  onPasswordChange: (value: string) => void
  onGenerate: () => void
}

const GenerateBar = ({ password, onPasswordChange, onGenerate }: GenerateBarProps) => {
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

  return (
    <Box className={styles.container}>
      <TextFieldComponent
        inputRef={inputRef}
        onChange={(event) => onPasswordChange(event.target.value)}
        value={password}
        className={styles.textField}
        handleGenerate={onGenerate}
      />
    </Box>
  )
}

export default GenerateBar
