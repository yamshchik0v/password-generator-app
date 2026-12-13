import { passwordCharacters } from './passwordCharacters'

const minimumPatternLength = 3
const keyboardRows = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm']

function inBothDirections(rows: string[]): string[] {
  return rows.flatMap((row) => [row, [...row].reverse().join('')])
}

const orderedAlphabetRows = inBothDirections([passwordCharacters.lowerLetters])
const shortSequenceRows = inBothDirections([...keyboardRows, passwordCharacters.digits])

interface PatternRange {
  start: number
  end: number
}

function findSequences(password: string, rows: string[], minLength: number): PatternRange[] {
  const ranges: PatternRange[] = []
  for (const row of rows) {
    let runLength = 1
    let previous = -1
    for (let index = 0; index <= password.length; index++) {
      const current = index < password.length ? row.indexOf(password[index]) : -1
      if (previous >= 0 && current === previous + 1) {
        runLength++
      } else {
        if (runLength >= minLength) ranges.push({ start: index - runLength, end: index })
        runLength = 1
      }
      previous = current
    }
  }
  return ranges
}

function findRepeats(password: string): PatternRange[] {
  const ranges: PatternRange[] = []
  const maxPeriod = Math.min(8, Math.floor(password.length / 2))
  for (let period = 1; period <= maxPeriod; period++) {
    let matching = 0
    for (let index = period; index <= password.length; index++) {
      if (index < password.length && password[index] === password[index - period]) {
        matching++
      } else {
        const completeLength = Math.floor((matching + period) / period) * period
        if (matching >= period && completeLength >= minimumPatternLength) {
          const start = index - matching - period
          ranges.push({ start, end: start + completeLength })
        }
        matching = 0
      }
    }
  }
  return ranges
}

export function findPasswordPatterns(password: string): string[] {
  const normalized = password.toLowerCase()
  const ranges = [
    ...findSequences(normalized, orderedAlphabetRows, minimumPatternLength),
    ...findSequences(normalized, shortSequenceRows, 3),
    ...findRepeats(normalized),
  ]
  const dominantLength = Math.max(minimumPatternLength, Math.ceil(password.length / 2))

  ranges.sort((first, second) => first.start - second.start || second.end - first.end)
  const patterns = new Set<string>()
  let coveredLength = 0
  let lastEnd = 0
  for (const { start, end } of ranges) {
    if (end <= lastEnd) continue
    // Count each password position once, even when two patterns overlap.
    coveredLength += end - Math.max(start, lastEnd)
    patterns.add(password.slice(start, end))
    lastEnd = end
  }
  return coveredLength >= dominantLength ? [...patterns] : []
}
