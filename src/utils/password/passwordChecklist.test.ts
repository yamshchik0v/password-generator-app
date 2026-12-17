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

  it.each(['P@SSW0RD', 'Welcome123', 'parol123'])('flags the newly listed password %j as a full match', (password) => {
    expect(checkPasswordComposition(password)?.commonPassword).toBe(true)
    expect(checkPasswordComposition(`z#${password}7`)?.commonPassword).toBe(false)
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
    '12.04.1998', '12/04/1998', '1998_04_12', '12041998', '19980412', '29.02.2000', '040199', '290200',
  ])('recognizes the valid date %j', (date) => {
    expect(findPasswordPatterns(date + '!')).toEqual([date])
  })

  it.each([
    '31.04.1987', '29.02.1999', '31/04/1987', '31041987', '72120419987', 'Q#x1998!mV7e&k2g',
    '310487', '290299', '7040199', 'Q#x040199!mV7e&k2g',
  ])('does not treat %j as a date or a simple year pattern', (password) => {
    expect(findPasswordPatterns(password)).toEqual([])
  })

  it.each(['1998', 'Petrov_1998!', 'Anna1998!'])('reports the year in the simple pattern %j', (password) => {
    expect(findPasswordPatterns(password)).toEqual(['1998'])
  })

  it('reports the date without treating the adjacent name as a pattern', () => {
    expect(findPasswordPatterns('AlEx04.01.1999')).toEqual(['04.01.1999'])
    expect(findPasswordPatterns('Alexander!')).toEqual([])
  })

  it.each([
    '', 'ab', '12', 'z#9Kqwerty8N!2mV@', 'z#9Kaaa8N!2mV@', '1!abcde!2345V@7#K29Xz',
  ])('ignores short or minor patterns in %j', (password) => {
    expect(findPasswordPatterns(password)).toEqual([])
  })
})
