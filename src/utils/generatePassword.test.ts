import { afterEach, describe, expect, it, jest } from '@jest/globals'
import generatePassword from './generatePassword'
import { hasOnlyPasswordCharacters, passwordCharacters } from './passwordCharacters'
import { passwordStrength } from './types'
import type { pwConfiguration } from './types'

const noGroups: pwConfiguration = {
  passwordLength: 16,
  lowerLetters: false,
  upperLetters: false,
  digits: false,
  specialCharacters: false,
}

afterEach(() => {
  jest.restoreAllMocks()
})

describe('generatePassword', () => {
  it.each([
    ['lowerLetters', /^[a-z]+$/],
    ['upperLetters', /^[A-Z]+$/],
    ['digits', /^[0-9]+$/],
  ] as const)('uses only %s when enabled alone', (group, alphabet) => {
    const result = generatePassword({ ...noGroups, [group]: true })

    expect(result.password).toHaveLength(16)
    expect(result.password).toMatch(alphabet)
  })

  it('uses the special-character alphabet when enabled alone', () => {
    const result = generatePassword({ ...noGroups, specialCharacters: true })

    expect(result.password).toHaveLength(16)
    expect([...result.password].every((character) => passwordCharacters.specialCharacters.includes(character))).toBe(true)
  })

  it('rejects positive lengths when every group is disabled', () => {
    expect(() => generatePassword(noGroups)).toThrow('Enable at least one character type')
  })

  it('retries out-of-range samples and can generate both 0 and 9', () => {
    const samples = [0, 0xffff_ffff, 9, 0, 0]
    const random = jest.spyOn(globalThis.crypto, 'getRandomValues').mockImplementation((buffer) => {
      const sample = samples.shift()
      if (!(buffer instanceof Uint32Array) || sample === undefined) {
        throw new Error('Unexpected random sample request')
      }
      buffer[0] = sample
      return buffer
    })

    const result = generatePassword({ ...noGroups, passwordLength: 2, digits: true })

    expect(result.password).toBe('90')
    expect(random).toHaveBeenCalledTimes(5)
  })

  it('returns metadata and uses only enabled groups in a mixed password', () => {
    jest.spyOn(Date, 'now').mockReturnValue(1234)
    const result = generatePassword({ ...noGroups, lowerLetters: true, digits: true })

    expect(result).toEqual({
      id: expect.stringMatching(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i),
      password: expect.stringMatching(/^[a-z0-9]{16}$/),
      timestamp: 1234,
      length: 16,
      strength: expect.any(Number),
    })
  })

  it('assigns the current strength rating to a short numeric password', () => {
    const result = generatePassword({ ...noGroups, passwordLength: 4, digits: true })
    expect(result.strength).toBe(passwordStrength.VERYWEAK)
  })
})

describe('hasOnlyPasswordCharacters', () => {
  it('accepts the complete alphabet and the empty field', () => {
    expect(hasOnlyPasswordCharacters(Object.values(passwordCharacters).join(''))).toBe(true)
    expect(hasOnlyPasswordCharacters('')).toBe(true)
  })

  it.each(['aЯ9', 'a 9', 'a\n9', 'a😃9', 'a-9'])('rejects characters outside the alphabet in %j', (value) => {
    expect(hasOnlyPasswordCharacters(value)).toBe(false)
  })
})
