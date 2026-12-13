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
    ['aaaaaa', 'повторяющиеся символы или фрагменты'],
    ['abcabcabc', 'повторяющиеся символы или фрагменты'],
    ['ABcdef', 'последовательность букв или цифр'],
    ['987654', 'последовательность букв или цифр'],
    ['QwErTy', 'цепочка соседних клавиш'],
    ['ytrewq', 'цепочка соседних клавиш'],
  ])('detects the dominant pattern in %j', (password, pattern) => {
    expect(findPasswordPatterns(password)).toContain(pattern)
  })

  it.each(['', 'abc', 'z#9Kqwerty8N!2mV@', 'z#9Kaaa8N!2mV@'])('ignores short or minor patterns in %j', (password) => {
    expect(findPasswordPatterns(password)).toEqual([])
  })
})
