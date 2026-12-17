import { Fragment } from 'react'
import { Box, Typography } from '@mui/material'
import type { assessPassword } from '../../../utils/password/assessPassword'
import { recommendedPasswordLength } from '../../../utils/password/passwordCharacters'
import CheckCircleOutline from '@mui/icons-material/CheckCircleOutline'
import HighlightOff from '@mui/icons-material/HighlightOff'
import RadioButtonUnchecked from '@mui/icons-material/RadioButtonUnchecked'
import styles from './passwordChecklist.module.css'

function RecommendationStatus({ passed }: { passed?: boolean }) {
  const status = passed === undefined ? 'Ожидает проверки' : passed ? 'Выполнено' : 'Не выполнено'
  const Icon = passed === undefined ? RadioButtonUnchecked : passed ? CheckCircleOutline : HighlightOff
  const color = passed === undefined ? 'action' : passed ? 'success' : 'error'

  return (
    <>
      <Icon color={color} fontSize='small' aria-hidden />
      <span className={styles.visuallyHidden}>{status}: </span>
    </>
  )
}

function ChecklistLabel({ label, color, status, wrap = false }: {
  label: string
  color: string
  status?: string
  wrap?: boolean
}) {
  return (
    <Box
      component='code'
      className={styles.characterLabel}
      sx={{
        color,
        bgcolor: 'action.hover',
        whiteSpace: wrap ? 'normal' : undefined,
        overflowWrap: wrap ? 'anywhere' : undefined,
      }}
    >
      {label}
      {status && <span className={styles.visuallyHidden}> {status}</span>}
    </Box>
  )
}

function CharacterLabel({ label, present }: { label: string; present?: boolean }) {
  const color = present === undefined ? 'text.primary' : present ? 'success.main' : 'error.main'
  const status = present === undefined ? undefined : present ? '(есть)' : '(отсутствуют)'
  return <ChecklistLabel label={label} color={color} status={status} />
}

export default function PasswordChecklist({ assessment, length }: {
  assessment: ReturnType<typeof assessPassword>
  length: number
}) {
  const checks = assessment?.checks
  const lengthColor = checks?.length ? 'success.main' : length >= 10 ? 'warning.main' : 'error.main'
  const hasAllCharacterTypes = checks
    ? checks.lowerLetters && checks.upperLetters && checks.digits && checks.specialCharacters
    : undefined

  return (
    <ul className={styles.recommendations}>
      <li>
        <RecommendationStatus passed={checks?.length} />
        <Typography variant='body1'>
          Не менее {recommendedPasswordLength} символов
          {assessment && (
            <>
              {' '}
              <ChecklistLabel label={String(length)} color={lengthColor} />
            </>
          )}
        </Typography>
      </li>
      <li>
        <RecommendationStatus passed={hasAllCharacterTypes} />
        <Typography variant='body1'>
          Есть <CharacterLabel label='малые' present={checks?.lowerLetters} />,{' '}
          <CharacterLabel label='заглавные' present={checks?.upperLetters} /> буквы,{' '}
          <CharacterLabel label='цифры' present={checks?.digits} />,{' '}
          <CharacterLabel label='символы' present={checks?.specialCharacters} />
        </Typography>
      </li>
      <li className={styles.patternRow}>
        <RecommendationStatus passed={assessment ? assessment.patterns.length === 0 : undefined} />
        <Typography variant='body1'>
          {assessment && assessment.patterns.length > 0 ? (
            <>
              Обнаружены шаблоны:{' '}
              {assessment.patterns.map((pattern, index) => (
                <Fragment key={pattern}>
                  {index > 0 && ', '}
                  <ChecklistLabel label={pattern} color='error.main' wrap />
                </Fragment>
              ))}
            </>
          ) : 'Не содержит простых шаблонов'}
        </Typography>
      </li>
      <li aria-hidden={!checks?.commonPassword}>
        <RecommendationStatus passed={false} />
        <Typography variant='body1'>
          Пароль найден в списке распространённых паролей. Использовать его небезопасно.
        </Typography>
      </li>
    </ul>
  )
}
