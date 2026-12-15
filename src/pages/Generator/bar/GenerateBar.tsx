import PasswordInput from './PasswordInput'
import Box from '@mui/material/Box'
import styles from './generateBar.module.css'

interface GenerateBarProps {
  password: string
  onPasswordChange: (value: string) => void
  onGenerate: () => void
}

const GenerateBar = ({ password, onPasswordChange, onGenerate }: GenerateBarProps) => {
  return (
    <Box className={styles.container}>
      <PasswordInput
        onChange={onPasswordChange}
        value={password}
        className={styles.textField}
        handleGenerate={onGenerate}
      />
    </Box>
  )
}

export default GenerateBar
