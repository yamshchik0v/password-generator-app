import { describe, expect, it } from '@jest/globals'
import { checkPasswordComposition } from './checkPasswordComposition'
import { findPasswordPatterns } from './findPasswordPatterns'

describe('checkPasswordComposition', () => {
  it('keeps the checklist neutral for an empty password', () => {
    expect(checkPasswordComposition('')).toBeNull()
  })

  it.each([[15, false], [16, true]] as const)('checks the length boundary at %i', (length, passed) => {
    expect(checkPasswordComposition('a'.repeat(length))?.length).toBe(passed)
  })

  it('marks each supported character group independently', () => {
    expect(checkPasswordComposition('abc9-')).toEqual({
      length: false,
      lowerLetters: true,
      upperLetters: false,
      digits: true,
      specialCharacters: false,
      commonPassword: false,
    })
    expect(checkPasswordComposition('Q!')).toMatchObject({
      lowerLetters: false,
      upperLetters: true,
      digits: false,
      specialCharacters: true,
    })
  })

  it('flags a whole common password regardless of case, separately from its composition', () => {
    expect(checkPasswordComposition('PASSWORD123!')).toMatchObject({
      upperLetters: true,
      digits: true,
      specialCharacters: true,
      commonPassword: true,
    })
    expect(checkPasswordComposition('PASSWORD123!x')?.commonPassword).toBe(false)
  })
})

describe('findPasswordPatterns', () => {
  it.each([
    ['aaaaaa', 'aaaaaa'],
    ['abcabcabc', 'abcabcabc'],
    ['ABcdef', 'ABcdef'],
    ['987654', '987654'],
    ['QwErTy', 'QwErTy'],
    ['ytrewq', 'ytrewq'],
    ['0000001', '000000'],
    ['abc', 'abc'],
    ['asd', 'asd'],
    ['123', '123'],
  ])('returns the original dominant fragment in %j', (password, pattern) => {
    expect(findPasswordPatterns(password)).toEqual([pattern])
  })

  it('lists distinct fragments in the order they appear', () => {
    expect(findPasswordPatterns('12345qwerty')).toEqual(['12345', 'qwerty'])
    expect(findPasswordPatterns('qwertyqwerty')).toEqual(['qwertyqwerty'])
  })

  it('combines keyboard fragments, including three adjacent keys', () => {
    expect(findPasswordPatterns('zxcvbnasdqwerty')).toEqual(['zxcvbn', 'asd', 'qwerty'])
  })

  it('includes three consecutive digits in a password dominated by patterns', () => {
    expect(findPasswordPatterns('ASDzxc123')).toEqual(['ASD', 'zxc', '123'])
    expect(findPasswordPatterns('ASDzxc321')).toEqual(['ASD', 'zxc', '321'])
  })

  it.each([
    '', 'ab', '12', 'z#9Kqwerty8N!2mV@', 'z#9Kaaa8N!2mV@', '1!abcde!2345V@7#K29Xz',
  ])('ignores short or minor patterns in %j', (password) => {
    expect(findPasswordPatterns(password)).toEqual([])
  })
})
