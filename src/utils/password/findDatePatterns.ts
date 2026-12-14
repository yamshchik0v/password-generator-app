const separatedDate = /(?<![0-9])(?:(\d{1,2})([./_])\d{1,2}\2(?:19|20)\d{2}|(?:19|20)\d{2}([./_])\d{1,2}\3\d{1,2})(?![0-9])/g
const compactDate = /(?<![0-9])(?:\d{8}|\d{6})(?![0-9])/g
const yearWithSimplePrefix = /^(?:[a-z]{1,8}[^a-z0-9]?)?((?:19|20)\d{2})[^a-z0-9]{0,2}$/i

function isCalendarDate(year: number, month: number, day: number): boolean {
  if (year < 1900 || year > 2099 || month < 1 || month > 12 || day < 1) return false
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate()
  return day <= daysInMonth
}

export function findDatePatterns(password: string): { start: number; end: number }[] {
  const dates: { start: number; end: number }[] = []

  for (const match of password.matchAll(separatedDate)) {
    const [first, month, last] = match[0].split(/[./_]/).map(Number)
    if (isCalendarDate(first, month, last) || isCalendarDate(last, month, first)) {
      dates.push({ start: match.index, end: match.index + match[0].length })
    }
  }

  for (const match of password.matchAll(compactDate)) {
    const date = match[0]
    const shortYear = date.length === 6
    // A two-digit year can represent any matching year in the supported century ranges.
    const dayFirstYear = Number(date.slice(4)) + (shortYear ? 2000 : 0)
    const dayFirst = isCalendarDate(dayFirstYear, Number(date.slice(2, 4)), Number(date.slice(0, 2)))
    const yearFirst = !shortYear && isCalendarDate(Number(date.slice(0, 4)), Number(date.slice(4, 6)), Number(date.slice(6)))
    if (dayFirst || yearFirst) dates.push({ start: match.index, end: match.index + date.length })
  }

  return dates
}

export function findYearWithSimplePrefix(password: string): string | undefined {
  return yearWithSimplePrefix.exec(password)?.[1]
}
