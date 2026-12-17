import PasswordInput from './PasswordInput'
import Box from '@mui/material/Box'
import type { Dispatch, SetStateAction } from 'react'
import styles from './generateBar.module.css'

interface GenerateBarProps {
  password: string
  onPasswordChange: (value: string) => void
  onGenerate: () => void
  setMessage: Dispatch<SetStateAction<string | null>>
}

const GenerateBar = ({ password, onPasswordChange, onGenerate, setMessage }: GenerateBarProps) => {
  return (
    <Box className={styles.container}>
      <PasswordInput
        onChange={onPasswordChange}
        value={password}
        className={styles.textField}
        handleGenerate={onGenerate}
        setMessage={setMessage}
      />
    </Box>
  )
}

export default GenerateBar
