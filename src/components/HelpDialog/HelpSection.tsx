import { Stack, Typography } from '@mui/material'
import type { ReactNode } from 'react'
import styles from './HelpDialog.module.css'

function HelpSection({ title, icon, children }: { title: string; icon?: ReactNode; children: ReactNode }) {
  return (
    <Stack component='section' spacing={1.25}>
      <Typography component='h2' variant='subtitle1' className={styles.sectionTitle}>
        {icon}
        {title}
      </Typography>
      {children}
    </Stack>
  )
}

export default HelpSection
