import type { pwConfiguration, passwordElement } from './types'
import getPasswordStrengthNumber from './getPasswordStrength'

function getRandomInRange(a: number, b: number): number {
  return Math.floor(Math.random() * (b - a)) + a
}

function getRandomUpperLetter(): string {
  const upperLetters: string = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  return upperLetters[getRandomInRange(0, upperLetters.length)]
}

function getRandomLowerLetter(): string {
  const lowerLetters: string = 'abcdefghijklmnopqrstuvwxyz'
  return lowerLetters[getRandomInRange(0, lowerLetters.length)]
}

function getRandomDigit(): string {
  return getRandomInRange(0, 9).toString()
}

function getRandomSpecialCharacter(): string {
  const specialCharacters: string = '!@#$%^&*()-_=+[]{};:\'"\\|,<>./?`~'
  return specialCharacters[getRandomInRange(0, specialCharacters.length)]
}

export default function passwordGenerator(configuration: pwConfiguration): passwordElement {
  let generatedPassword: string = ''

  const charGetters: (() => string)[] = []

  if (configuration.upperLetters) charGetters.push(getRandomUpperLetter)
  if (configuration.lowerLetters) charGetters.push(getRandomLowerLetter)
  if (configuration.digits) charGetters.push(getRandomDigit)
  if (configuration.specialCharacters) charGetters.push(getRandomSpecialCharacter)

  let i = 0

  while (i < configuration.passwordLength) {
    generatedPassword += charGetters[getRandomInRange(0, charGetters.length)]()
    i++
  }

  return {
    id: Math.round(Math.random() * 1000000000),
    password: generatedPassword,
    timestamp: Date.now(),
    favorite: false,
    strength: getPasswordStrengthNumber(generatedPassword)
  }
}
