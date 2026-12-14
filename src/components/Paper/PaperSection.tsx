import Paper from '@mui/material/Paper'
import type { ReactNode } from 'react'
import styles from './paperSection.module.css'

interface PaperSectionProps {
  children: ReactNode
  label: string
  className?: string
  component?: 'section' | 'aside'
}

const PaperSection = ({ children, label, className, component = 'section' }: PaperSectionProps) => {
  return (
    <Paper
      component={component}
      className={className ? `${styles.container} ${className}` : styles.container}
      aria-label={label}
    >
      {children}
    </Paper>
  )
}
export default PaperSection
