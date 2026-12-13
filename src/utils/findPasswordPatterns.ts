import { passwordCharacters } from './passwordCharacters'

const sequences = [passwordCharacters.lowerLetters, passwordCharacters.digits]
const keyboardRows = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm']

function containsSequence(password: string, rows: string[], minLength: number): boolean {
  for (const row of rows) {
    const reversed = [...row].reverse().join('')
    for (let start = 0; start + minLength <= row.length; start++) {
      if (password.includes(row.slice(start, start + minLength)) ||
          password.includes(reversed.slice(start, start + minLength))) {
        return true
      }
    }
  }
  return false
}

function containsRepeat(password: string, minLength: number): boolean {
  const maxPeriod = Math.min(8, Math.floor(password.length / 2))
  for (let period = 1; period <= maxPeriod; period++) {
    let matching = 0
    for (let index = period; index < password.length; index++) {
      matching = password[index] === password[index - period] ? matching + 1 : 0
      const completeLength = Math.floor((matching + period) / period) * period
      if (matching >= period && completeLength >= minLength) return true
    }
  }
  return false
}

export function findPasswordPatterns(password: string): string[] {
  const normalized = password.toLowerCase()
  // Warn when a pattern accounts for at least half of the password.
  const minLength = Math.max(4, Math.ceil(normalized.length / 2))
  const patterns: string[] = []

  if (containsRepeat(normalized, minLength)) patterns.push('повторяющиеся символы или фрагменты')
  if (containsSequence(normalized, sequences, minLength)) patterns.push('последовательность букв или цифр')
  if (containsSequence(normalized, keyboardRows, minLength)) patterns.push('цепочка соседних клавиш')

  return patterns
}
