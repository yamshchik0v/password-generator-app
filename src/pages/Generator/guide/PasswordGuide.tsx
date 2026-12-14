import ExpandMore from '@mui/icons-material/ExpandMore'
import { Accordion, AccordionDetails, AccordionSummary, Box, Typography } from '@mui/material'
import styles from './passwordGuide.module.css'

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

export default function PasswordGuide() {
  return (
    <Box className={styles.topics}>
      <Typography component='h2' variant='subtitle1' fontWeight={600}>
        Гайд по паролям
      </Typography>
      {topics.map(({ id, title, text }) => (
        <Accordion key={id} disableGutters elevation={0} variant='outlined'>
          <AccordionSummary
            id={`password-guide-${id}-heading`}
            aria-controls={`password-guide-${id}-content`}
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
  )
}
