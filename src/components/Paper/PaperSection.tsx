import Paper from '@mui/material/Paper'
import type { ReactNode } from 'react'
import styles from './paperSection.module.css'

interface PaperSectionProps {
  children: ReactNode
  label: string
  className?: string
  component?: 'section' | 'aside'
  scrollable?: boolean
}

const PaperSection = ({ children, label, className, component = 'section', scrollable = false }: PaperSectionProps) => {
  return (
    <Paper
      component={component}
      className={[styles.container, scrollable && styles.scrollable, className].filter(Boolean).join(' ')}
      aria-label={label}
      tabIndex={scrollable ? 0 : undefined}
    >
      {children}
    </Paper>
  )
}
export default PaperSection
