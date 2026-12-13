import { checkPasswordComposition } from '../../../utils/checkPasswordComposition'
import { recommendedPasswordLength } from '../../../utils/passwordCharacters'
import { findPasswordPatterns } from '../../../utils/findPasswordPatterns'
import CheckCircleOutline from '@mui/icons-material/CheckCircleOutline'
import ExpandMore from '@mui/icons-material/ExpandMore'
import HighlightOff from '@mui/icons-material/HighlightOff'
import RadioButtonUnchecked from '@mui/icons-material/RadioButtonUnchecked'
import { Accordion, AccordionDetails, AccordionSummary, Alert, Box, Typography } from '@mui/material'
import styles from './passwordGuide.module.css'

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

function CharacterLabel({ label, present }: { label: string; present?: boolean }) {
  const color = present === undefined ? 'text.primary' : present ? 'success.main' : 'error.main'

  return (
    <Box component='code' className={styles.characterLabel} sx={{ color, bgcolor: 'action.hover' }}>
      {label}
      {present !== undefined && (
        <span className={styles.visuallyHidden}>{present ? ' (есть)' : ' (отсутствуют)'}</span>
      )}
    </Box>
  )
}

const topics = [
  {
    id: 'share',
    title: 'Никогда не делитесь своим паролем',
    text: 'Риск утечки пароля возрастает, если вы делитесь им с другими людьми. Никогда не отправляйте свой пароль по электронной почте или в сообщениях.',
  },
  {
    id: 'reuse',
    title: 'Используйте разные пароли для каждого аккаунта',
    text: 'Если пароль раскрывается в результате утечки, любой, кто его знает, может попытаться использовать его на других сайтах. Менеджер паролей может хранить уникальный пароль для каждого аккаунта.',
  },
  {
    id: 'mfa',
    title: 'Включите многофакторную аутентификацию',
    text: 'Дополнительный фактор входа помогает защитить ваш аккаунт, если ваш пароль будет украден. Используйте ключ доступа или ключ безопасности, где это возможно.',
  },
  {
    id: 'strong',
    title: 'Используйте только надежные и длинные пароли',
    text: 'Надежные и длинные пароли сложнее угадать и взломать. Если ваш пароль короткий / простой / с повторящимися символами или простыми комбинациями (например: 123456, qwerty, asdzxc), его легко взломать методом перебора. Используйте генератор паролей, чтобы создать надежный пароль.',
  }
  
]

export default function PasswordGuide({ password }: { password: string }) {
  const checks = checkPasswordComposition(password)
  const patterns = findPasswordPatterns(password)
  const hasAllCharacterTypes = checks
    ? checks.lowerLetters && checks.upperLetters && checks.digits && checks.specialCharacters
    : undefined

  return (
    <>
      <ul className={styles.recommendations}>
        <li>
          <RecommendationStatus passed={checks?.length} />
          <Typography variant='body2'>Не менее {recommendedPasswordLength} символов</Typography>
        </li>
        <li>
          <RecommendationStatus passed={hasAllCharacterTypes} />
          <Typography variant='body2'>
            Есть <CharacterLabel label='малые' present={checks?.lowerLetters} />,{' '}
            <CharacterLabel label='заглавные' present={checks?.upperLetters} /> буквы,{' '}
            <CharacterLabel label='цифры' present={checks?.digits} />,{' '}
            <CharacterLabel label='символы' present={checks?.specialCharacters} />
          </Typography>
        </li>
      </ul>

      {checks?.commonPassword && (
        <Alert severity='warning' sx={{ mb: 2 }}>
          Распространённый пароль. Выберите другой или сгенерируйте новый.
        </Alert>
      )}
      {patterns.length > 0 && (
        <Alert severity='warning' sx={{ mb: 2 }}>
          Обнаружены простые шаблоны: {patterns.join(', ')}.
        </Alert>
      )}

      <Box className={styles.topics}>
        {topics.map(({ id, title, text }) => (
          <Accordion key={id} disableGutters elevation={0} variant='outlined'>
            <AccordionSummary
              id={`password-guide-${id}-heading`}
              expandIcon={<ExpandMore />}
            >
              <Typography variant='body2' sx={{ fontWeight: 600 }}>
                {title}
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography variant='body2' color='text.secondary'>
                {text}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
    </>
  )
}
