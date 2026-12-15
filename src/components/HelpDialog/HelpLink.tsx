import { IconButton, Tooltip } from '@mui/material'
import type { ReactNode } from 'react'
import styles from './HelpDialog.module.css'

function HelpLink({
  href,
  label,
  icon,
  service,
}: {
  href: string
  label: string
  icon: ReactNode
  service: 'mail' | 'telegram' | 'github'
}) {
  const opensNewTab = href.startsWith('https://')

  return (
    <Tooltip title={label} arrow>
      <IconButton
        component='a'
        href={href}
        target={opensNewTab ? '_blank' : undefined}
        rel={opensNewTab ? 'noopener noreferrer' : undefined}
        aria-label={label}
        className={`${styles.link} ${styles[service]}`}
      >
        {icon}
      </IconButton>
    </Tooltip>
  )
}

export default HelpLink
