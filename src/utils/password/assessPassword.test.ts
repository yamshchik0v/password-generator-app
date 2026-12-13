import { describe, expect, it } from '@jest/globals'
import { assessPassword } from './assessPassword'

const digitsOnly = {
  passwordLength: 16,
  lowerLetters: false,
  upperLetters: false,
  digits: true,
  specialCharacters: false,
}

describe('assessPassword', () => {
  it('has no verdict for an empty field', () => {
    expect(assessPassword('')).toBeNull()
  })

  it.each(['aB7!', 'Password123!', '0000000000000001', 'zxcvbnasdqwerty'])('rates %j as weak', (password) => {
    expect(assessPassword(password, digitsOnly)?.verdict).toBe('weak')
  })

  it('rates an eight-character password without warnings as good', () => {
    expect(assessPassword('kA6#n9Z!')?.verdict).toBe('good')
  })

  it('rates 16 random digits as good and 20 random digits as strong', () => {
    const digits = '50829476031582740963'
    expect(assessPassword(digits.slice(0, 16), digitsOnly)?.verdict).toBe('good')
    expect(assessPassword(digits, { ...digitsOnly, passwordLength: 20 })?.verdict).toBe('strong')
    expect(assessPassword(digits)?.verdict).toBe('good')
  })

  it('accounts for the smallest selected group when groups have different sizes', () => {
    const configuration = { ...digitsOnly, passwordLength: 18, upperLetters: true }
    // Two groups of 10 and 26 characters yield about 78 conservative bits at length 18.
    expect(assessPassword('K58VZ2947QMJ6T3C15', configuration)?.verdict).toBe('strong')
    // With just those same two groups, length 13 cannot meet the length recommendation.
    expect(assessPassword('K58VZ2947QMJ6', { ...configuration, passwordLength: 13 })?.verdict).toBe('good')
  })
})
