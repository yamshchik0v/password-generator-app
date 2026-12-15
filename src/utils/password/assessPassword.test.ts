import { describe, expect, it } from '@jest/globals'
import { assessPassword } from './assessPassword'

describe('assessPassword', () => {
  it('has no verdict for an empty field', () => {
    expect(assessPassword('')).toBeNull()
  })

  it('updates the verdict when an exact match is available in the extended list', () => {
    const password = 'mN7!Z2@gL5#vR8tQ'
    const extendedList = new Set([password.toLowerCase()])

    expect(assessPassword(password)?.verdict).toBe('strong')
    expect(assessPassword(password, extendedList)).toMatchObject({
      checks: { commonPassword: true },
      verdict: 'weak',
    })
    expect(assessPassword(password + '!', extendedList)?.checks.commonPassword).toBe(false)
    expect(assessPassword('PASSWORD123!', extendedList)?.checks.commonPassword).toBe(true)
  })

  it.each(['aB7!', 'Password123!', '0000000000000001', 'zxcvbnasdqwerty'])('rates %j as weak', (password) => {
    expect(assessPassword(password)?.verdict).toBe('weak')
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

  it('estimates entropy from character groups present in the password', () => {
    const digits = '5082947603158274'
    expect(assessPassword(digits)?.entropyBits).toBeCloseTo(16 * Math.log2(10))
    expect(assessPassword(digits + 'A')?.entropyBits).toBeCloseTo(17 * Math.log2(36))
  })

  it('rates a calendar date or a simple year suffix as weak, but ignores an incidental year', () => {
    expect(assessPassword('12.04.1998!')?.verdict).toBe('weak')
    expect(assessPassword('Ab040199!')).toMatchObject({ patterns: ['040199'], verdict: 'weak' })
    expect(assessPassword('Anna1998!')?.verdict).toBe('weak')
    expect(assessPassword('Q#x1998!mV7e&k2g')).toMatchObject({ patterns: [], verdict: 'strong' })
  })

  it('rates 16 random digits as good and 20 random digits as strong', () => {
    const digits = '50829476031582740963'
    expect(assessPassword(digits.slice(0, 16))?.verdict).toBe('good')
    expect(assessPassword(digits)?.verdict).toBe('strong')
  })

  it('keeps a strong verdict when adding a character without introducing a pattern', () => {
    const password = ';56krsOb5{6tvs81'
    expect(assessPassword(password)?.verdict).toBe('strong')
    expect(assessPassword(password + '!')?.verdict).toBe('strong')
    expect(assessPassword('0000000000000001')?.verdict).toBe('weak')
  })

  it('keeps the minimum length recommendation for the strong verdict', () => {
    expect(assessPassword('K58VZ2947QMJ6T3C15')?.verdict).toBe('strong')
    expect(assessPassword('K58VZ2947QMJ6')?.verdict).toBe('good')
  })
})
