import GitHub from '@mui/icons-material/GitHub'
import MailOutline from '@mui/icons-material/MailOutline'
import Telegram from '@mui/icons-material/Telegram'
import { IconButton, Tooltip } from '@mui/material'
import type { ServiceLinkInfo } from '../../../app/links'
import styles from './ServiceLink.module.css'

const icons = { mail: MailOutline, telegram: Telegram, github: GitHub }

export default function ServiceLink({ link, compact = false }: { link: ServiceLinkInfo; compact?: boolean }) {
  const { href, label, service } = link
  const Icon = icons[service]
  const opensNewTab = href.startsWith('https://')

  return (
    <Tooltip title={label} arrow>
      <IconButton
        component='a'
        href={href}
        target={opensNewTab ? '_blank' : undefined}
        rel={opensNewTab ? 'noopener noreferrer' : undefined}
        aria-label={label}
        className={[styles.link, styles[service], compact && styles.compact].filter(Boolean).join(' ')}
        sx={theme => ({
          '--link-color': theme.palette.text.secondary,
          '--link-bg': theme.palette.action.hover,
          '--link-focus-color': theme.palette.primary.main,
        })}
      >
        <Icon className={styles.icon} fontSize='small' />
      </IconButton>
    </Tooltip>
  )
}
