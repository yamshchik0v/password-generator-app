import type { pwConfiguration, passwordElement } from './types'
import getPasswordStrengthNumber from './getPasswordStrength'

function getRandomIndex(size: number): number {
  const buffer = new Uint32Array(1)
  const randomValues = 2 ** 32
  const limit = randomValues - (randomValues % size)
  do {
    crypto.getRandomValues(buffer)
  } while (buffer[0] >= limit)
  return buffer[0] % size
}

function getRandomUpperLetter(): string {
  const upperLetters: string = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  return upperLetters[getRandomIndex(upperLetters.length)]
}

function getRandomLowerLetter(): string {
  const lowerLetters: string = 'abcdefghijklmnopqrstuvwxyz'
  return lowerLetters[getRandomIndex(lowerLetters.length)]
}

function getRandomDigit(): string {
  return getRandomIndex(10).toString()
}

function getRandomSpecialCharacter(): string {
  const specialCharacters: string = '!@#$%^&*()_=+[]{};:\'"\\|,<>./?~'
  return specialCharacters[getRandomIndex(specialCharacters.length)]
}

export default function generatePassword(configuration: pwConfiguration): passwordElement {
  let generatedPassword: string = ''

  const charGetters: (() => string)[] = []

  if (configuration.upperLetters) charGetters.push(getRandomUpperLetter)
  if (configuration.lowerLetters) charGetters.push(getRandomLowerLetter)
  if (configuration.digits) charGetters.push(getRandomDigit)
  if (configuration.specialCharacters) charGetters.push(getRandomSpecialCharacter)
  if (charGetters.length === 0 && configuration.passwordLength > 0) {
    throw new Error('Enable at least one character type to generate a password')
  }

  let i = 0

  while (i < configuration.passwordLength) {
    generatedPassword += charGetters[getRandomIndex(charGetters.length)]()
    i++
  }

  return {
    id: crypto.randomUUID(),
    password: generatedPassword,
    timestamp: Date.now(),
    length: configuration.passwordLength,
    favorite: false,
    strength: getPasswordStrengthNumber(generatedPassword)
  }
}
