import type { pwConfiguration } from './types'

export const recommendedPasswordLength = 16

export const passwordCharacters = {
  upperLetters: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowerLetters: 'abcdefghijklmnopqrstuvwxyz',
  digits: '0123456789',
  specialCharacters: '!@#$%^&*()_=+[]{};:\'"\\|,<>./?~',
}

const allowedCharacters = new Set(Object.values(passwordCharacters).join(''))

export function getEnabledCharacterGroups(configuration: pwConfiguration): string[] {
  const groups = ['upperLetters', 'lowerLetters', 'digits', 'specialCharacters'] as const
  return groups.filter((group) => configuration[group]).map((group) => passwordCharacters[group])
}

export function hasOnlyPasswordCharacters(value: string): boolean {
  for (const character of value) {
    if (!allowedCharacters.has(character)) return false
  }
  return true
}
