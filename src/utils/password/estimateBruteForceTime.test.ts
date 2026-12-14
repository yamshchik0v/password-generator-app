import { describe, expect, it } from '@jest/globals'
import { estimateBruteForceSeconds, formatBruteForceTime } from './estimateBruteForceTime'
import { assessPassword } from './assessPassword'

describe('estimateBruteForceSeconds', () => {
  it('uses half of the search space at the assumed speed', () => {
    expect(estimateBruteForceSeconds(9, 94)).toBeCloseTo(286497.4)
    expect(formatBruteForceTime(estimateBruteForceSeconds(9, 94))).toBe('3,3 дня')
  })

  it('formats extremely short or long durations without exposing overflow', () => {
    expect(formatBruteForceTime(estimateBruteForceSeconds(4, 10))).toBe('меньше секунды')
    expect(formatBruteForceTime(estimateBruteForceSeconds(1000, 94))).toBe('больше миллиона лет')
  })

  it('uses generation settings for generated passwords and observed groups for manual input', () => {
    expect(assessPassword('98765432')?.bruteForceSeconds).toBe(estimateBruteForceSeconds(8, 10))
    expect(assessPassword('98765432', {
      passwordLength: 8,
      digits: true,
      upperLetters: true,
      lowerLetters: false,
      specialCharacters: false,
    })?.bruteForceSeconds).toBe(estimateBruteForceSeconds(8, 36))
  })
})
