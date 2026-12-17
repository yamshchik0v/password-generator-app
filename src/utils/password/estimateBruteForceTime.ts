const attemptsPerSecond = 1e12
const secondsPerYear = 365 * 24 * 60 * 60

const durationUnits = [
  { unit: 'year', seconds: secondsPerYear },
  { unit: 'day', seconds: 86400 },
  { unit: 'hour', seconds: 3600 },
  { unit: 'minute', seconds: 60 },
  { unit: 'second', seconds: 1 },
] as const

export function estimateBruteForceSeconds(length: number, alphabetSize: number): number {
  return alphabetSize ** length / (2 * attemptsPerSecond)
}

export function formatBruteForceTime(seconds: number): string {
  if (seconds < 1) return 'меньше секунды'
  if (seconds > 1e6 * secondsPerYear) return 'больше миллиона лет'

  for (const { unit, seconds: unitSeconds } of durationUnits) {
    if (seconds >= unitSeconds) {
      return new Intl.NumberFormat('ru-RU', {
        style: 'unit',
        unit,
        unitDisplay: 'long',
        maximumFractionDigits: 1,
      }).format(seconds / unitSeconds)
    }
  }
  return '—'
}
