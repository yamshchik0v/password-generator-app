import { Alert, Box, Typography } from '@mui/material'
import { assessPassword } from '../../../utils/password/assessPassword'
import type { pwConfiguration } from '../../../utils/password/types'
import PasswordChecklist from './PasswordChecklist'
import PasswordGuideTopics from './PasswordGuideTopics'

const verdicts = {
  weak: { label: 'Слабый', color: 'error.main' },
  good: { label: 'Хороший', color: 'warning.main' },
  strong: { label: 'Надёжный', color: 'success.main' },
}
const entropyFormat = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 1 })

export default function PasswordGuide({ password, generationConfiguration }: {
  password: string
  generationConfiguration: pwConfiguration | null
}) {
  const assessment = assessPassword(password, generationConfiguration)
  const verdict = assessment ? verdicts[assessment.verdict] : null

  return (
    <>
      <Typography variant='subtitle1' aria-live='polite'>
        Оценка пароля:{' '}
        <Box component='span' sx={{ color: verdict?.color ?? 'text.secondary', fontWeight: 600 }}>
          {verdict?.label ?? 'ожидает проверки'}
        </Box>
      </Typography>
      {assessment && (
        <Typography
          component='p'
          variant='caption'
          color='text.secondary'
          sx={{ mb: 1.5 }}
          title={generationConfiguration
            ? 'Консервативная оценка случайности по настройкам генерации'
            : 'Теоретическая оценка при равномерном случайном выборе из обнаруженных групп символов'}
        >
          Энтропия: {entropyFormat.format(assessment.entropyBits)} бит
        </Typography>
      )}
      <PasswordChecklist assessment={assessment} length={password.length} />

      {assessment?.checks.commonPassword && (
        <Alert severity='warning' sx={{ mb: 2 }}>
          Распространённый пароль. Выберите другой или сгенерируйте новый.
        </Alert>
      )}
      <PasswordGuideTopics />
    </>
  )
}
