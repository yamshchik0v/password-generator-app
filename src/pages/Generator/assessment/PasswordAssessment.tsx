import HelpOutline from '@mui/icons-material/HelpOutline'
import { Box, IconButton, Paper, Tooltip, Typography } from '@mui/material'
import { useLayoutEffect, useRef } from 'react'
import { assessPassword } from '../../../utils/password/assessPassword'
import { formatBruteForceTime } from '../../../utils/password/estimateBruteForceTime'
import PasswordChecklist from './PasswordChecklist'
import { useExtendedPasswordList } from './useExtendedPasswordList'
import styles from './passwordAssessment.module.css'

const verdicts = {
  weak: { label: 'Слабый', color: 'error.main' },
  good: { label: 'Хороший', color: 'warning.main' },
  strong: { label: 'Надёжный', color: 'success.main' },
}
const entropyFormat = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 1 })

function MetricLabel({ label, explanation, visible }: { label: string; explanation: string; visible: boolean }) {
  return (
    <Typography
      component='dt'
      variant='body1'
      color='text.secondary'
      sx={{ display: 'flex', alignItems: 'center', gap: 0.25 }}
    >
      {label}
      <Tooltip title={explanation} describeChild arrow>
        <IconButton size='small' aria-label={`Пояснение: ${label}`} tabIndex={visible ? 0 : -1} sx={{ p: 0.25 }}>
          <HelpOutline sx={{ fontSize: 14 }} />
        </IconButton>
      </Tooltip>
    </Typography>
  )
}

export default function PasswordAssessment({ password }: { password: string }) {
  const dictionary = useExtendedPasswordList()
  const assessment = assessPassword(password, dictionary.passwords)
  const verdict = assessment ? verdicts[assessment.verdict] : null
  const lastMetrics = useRef<{ entropyBits: number; bruteForceSeconds: number } | null>(null)
  const entropyBits = assessment?.entropyBits
  const bruteForceSeconds = assessment?.bruteForceSeconds
  const metrics = assessment ?? lastMetrics.current
  const metricsVisible = Boolean(assessment)

  useLayoutEffect(() => {
    if (entropyBits !== undefined && bruteForceSeconds !== undefined) {
      lastMetrics.current = { entropyBits, bruteForceSeconds }
    }
  }, [entropyBits, bruteForceSeconds])

  return (
    <>
      <Typography variant='subtitle1' aria-live='polite' className={styles.verdict}>
        Оценка пароля:{' '}
        <Box component='span' sx={{ color: verdict?.color ?? 'text.secondary', fontWeight: 600 }}>
          {verdict?.label ?? 'ожидает проверки'}
        </Box>
      </Typography>
      <PasswordChecklist assessment={assessment} length={password.length} />
      {metricsVisible && dictionary.status !== 'ready' && (
        <Typography component='p' variant='caption' color='text.secondary' role='status' className={styles.dictionaryStatus}>
          {dictionary.status === 'loading'
            ? 'Расширенный словарь загружается…'
            : 'Расширенный словарь недоступен. Используется короткий список.'}
        </Typography>
      )}
      <div className={styles.metrics} data-visible={metricsVisible} aria-hidden={!metricsVisible}>
        <Paper
          component='section'
          variant='outlined'
          aria-labelledby='password-brute-force-title'
          className={styles.metricCard}
          sx={{ p: 1.5, bgcolor: 'action.hover' }}
        >
          <Typography id='password-brute-force-title' component='h2' variant='body1' fontWeight={600}>
            Теоретический расчёт перебора
          </Typography>
          <Box
            component='dl'
            className={styles.metricValues}
          >
            <Box>
              <MetricLabel
                label='Энтропия'
                explanation='Теоретическая оценка в битах. Предполагает, что каждый символ выбирался случайно и с одинаковой вероятностью из групп, представленных в пароле.'
                visible={metricsVisible}
              />
              <Typography
                component='dd'
                variant='body1'
                fontWeight={600}
                sx={{ m: 0, fontVariantNumeric: 'tabular-nums' }}
              >
                {metrics ? `${entropyFormat.format(metrics.entropyBits)} бит` : '—'}
              </Typography>
            </Box>
            <Box>
              <MetricLabel
                label='Перебор в среднем'
                explanation='При 1 трлн попыток в секунду, без учёта шаблонов'
                visible={metricsVisible}
              />
              <Typography component='dd' variant='body1' fontWeight={600} className={styles.bruteForceValue} sx={{ m: 0 }}>
                {metrics ? formatBruteForceTime(metrics.bruteForceSeconds) : '—'}
              </Typography>
            </Box>
          </Box>
        </Paper>
      </div>
    </>
  )
}
