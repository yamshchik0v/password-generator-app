import HelpOutline from '@mui/icons-material/HelpOutline'
import { Box, IconButton, Paper, Tooltip, Typography } from '@mui/material'
import { assessPassword } from '../../../utils/password/assessPassword'
import { formatBruteForceTime } from '../../../utils/password/estimateBruteForceTime'
import type { pwConfiguration } from '../../../utils/password/types'
import PasswordChecklist from './PasswordChecklist'

const verdicts = {
  weak: { label: 'Слабый', color: 'error.main' },
  good: { label: 'Хороший', color: 'warning.main' },
  strong: { label: 'Надёжный', color: 'success.main' },
}
const entropyFormat = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 1 })

function MetricLabel({ label, explanation }: { label: string; explanation: string }) {
  return (
    <Typography
      component='dt'
      variant='caption'
      color='text.secondary'
      sx={{ display: 'flex', alignItems: 'center', gap: 0.25 }}
    >
      {label}
      <Tooltip title={explanation} describeChild arrow>
        <IconButton size='small' aria-label={`Пояснение: ${label}`} sx={{ p: 0.25 }}>
          <HelpOutline sx={{ fontSize: 14 }} />
        </IconButton>
      </Tooltip>
    </Typography>
  )
}

export default function PasswordAssessment({ password, generationConfiguration }: {
  password: string
  generationConfiguration: pwConfiguration | null
}) {
  const assessment = assessPassword(password, generationConfiguration)
  const verdict = assessment ? verdicts[assessment.verdict] : null

  return (
    <>
      <Typography variant='subtitle1' aria-live='polite' sx={{ mb: 2 }}>
        Оценка пароля:{' '}
        <Box component='span' sx={{ color: verdict?.color ?? 'text.secondary', fontWeight: 600 }}>
          {verdict?.label ?? 'ожидает проверки'}
        </Box>
      </Typography>
      <PasswordChecklist assessment={assessment} length={password.length} />
      {assessment && (
        <Paper
          component='section'
          variant='outlined'
          aria-labelledby='password-brute-force-title'
          sx={{ mt: 'auto', p: 1.5, bgcolor: 'action.hover' }}
        >
          <Typography id='password-brute-force-title' component='h2' variant='body2' fontWeight={600}>
            Теоретический расчёт перебора
          </Typography>
          <Box
            component='dl'
            sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 8rem), 1fr))', gap: 1, m: 0, my: 1 }}
          >
            <Box>
              <MetricLabel
                label='Энтропия'
                explanation={generationConfiguration
                  ? 'Мера случайности в битах. Оценивается консервативно по настройкам генерации.'
                  : 'Мера случайности в битах. Оценка предполагает случайный выбор из обнаруженных групп символов.'}
              />
              <Typography
                component='dd'
                variant='body1'
                fontWeight={600}
                sx={{ m: 0, fontVariantNumeric: 'tabular-nums' }}
              >
                {entropyFormat.format(assessment.entropyBits)} бит
              </Typography>
            </Box>
            <Box>
              <MetricLabel
                label='Перебор в среднем'
                explanation='При 1 трлн попыток в секунду, без учёта шаблонов'
              />
              <Typography component='dd' variant='body1' fontWeight={600} sx={{ m: 0 }}>
                {formatBruteForceTime(assessment.bruteForceSeconds)}
              </Typography>
            </Box>
          </Box>
        </Paper>
      )}
    </>
  )
}
