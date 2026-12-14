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

  it('keeps the patterns visible and rates a long password with a varied remainder as good', () => {
    expect(assessPassword('asd123.Askx#321')).toMatchObject({
      patterns: ['asd', '123', '321'],
      verdict: 'good',
    })
  })

  it.each([
    'asd123.kQ#89', 'qwertyqwerty#9', 'qwerty12345abcdeFG',
  ])('rates %j as weak when patterns leave too little variety', (password) => {
    expect(assessPassword(password)?.verdict).toBe('weak')
  })

  it('estimates entropy from known generation groups or observed groups for manual input', () => {
    const digits = '5082947603158274'
    expect(assessPassword(digits, { ...digitsOnly, upperLetters: true })?.entropyBits)
      .toBeCloseTo(16 * Math.log2(20))
    expect(assessPassword(digits)?.entropyBits).toBeCloseTo(16 * Math.log2(10))
  })

  it('rates a calendar date or a simple year suffix as weak, but ignores an incidental year', () => {
    expect(assessPassword('12.04.1998!')?.verdict).toBe('weak')
    expect(assessPassword('Ab040199!')).toMatchObject({ patterns: ['040199'], verdict: 'weak' })
    expect(assessPassword('Anna1998!')?.verdict).toBe('weak')
    expect(assessPassword('Q#x1998!mV7e&k2g')?.verdict).toBe('good')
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
