import { Fragment, useState } from 'react'
import ChevronRightRounded from '@mui/icons-material/ChevronRightRounded'
import IconButton from '@mui/material/IconButton'
import Paper from '@mui/material/Paper'
import { passwordShortcuts } from '../../utils/password/passwordShortcuts'
import KeyboardShortcut from '../UI/keyboard/KeyboardShortcut'
import styles from './Sidebar.module.css'

const storageKey = 'passwordShortcutsExpanded'

function readExpanded() {
  try {
    return localStorage.getItem(storageKey) !== 'false'
  } catch {
    return true
  }
}

export default function ShortcutHint() {
  const [expanded, setExpanded] = useState(readExpanded)

  function toggleExpanded() {
    const nextExpanded = !expanded
    setExpanded(nextExpanded)

    try {
      localStorage.setItem(storageKey, String(nextExpanded))
    } catch {
      // The hint still works when browser storage is unavailable.
    }
  }

  return (
    <Paper className={styles.shortcuts} variant='outlined' data-expanded={expanded}>
      <IconButton
        className={styles.shortcutToggle}
        aria-label={expanded ? 'Свернуть подсказку с горячими клавишами' : 'Развернуть подсказку с горячими клавишами'}
        aria-expanded={expanded}
        aria-controls='password-shortcuts'
        color='inherit'
        onClick={toggleExpanded}
      >
        <ChevronRightRounded fontSize='small' />
      </IconButton>
      <div className={styles.shortcutViewport} id='password-shortcuts' aria-hidden={!expanded}>
        <div className={styles.shortcutContent}>
          {Object.values(passwordShortcuts).map(({ keys, label }) => (
            <Fragment key={label}>
              <span className={styles.shortcutAction}>{label}</span>
              <KeyboardShortcut keys={keys} />
            </Fragment>
          ))}
        </div>
      </div>
    </Paper>
  )
}
