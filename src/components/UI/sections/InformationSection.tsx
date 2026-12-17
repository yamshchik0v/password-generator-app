import { Stack, Typography } from '@mui/material'
import type { ReactNode } from 'react'
import styles from './InformationSection.module.css'

interface InformationSectionProps {
  title: string
  icon?: ReactNode
  children: ReactNode
  component?: 'section' | 'li'
  heading?: 'h2' | 'h3'
}

export default function InformationSection({
  title, icon, children, component = 'section', heading = 'h2',
}: InformationSectionProps) {
  return (
    <Stack component={component} spacing={1.25}>
      <Typography component={heading} variant='subtitle1' className={styles.title}>
        {icon}
        {title}
      </Typography>
      {children}
    </Stack>
  )
}
