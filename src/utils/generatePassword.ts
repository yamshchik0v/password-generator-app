import type { pwConfiguration, passwordElement } from './types'
import getPasswordStrengthNumber from './getPasswordStrength'
import { passwordCharacters } from './passwordCharacters'

function getRandomIndex(size: number): number {
  const buffer = new Uint32Array(1)
  const randomValues = 2 ** 32
  const limit = randomValues - (randomValues % size)
  do {
    crypto.getRandomValues(buffer)
  } while (buffer[0] >= limit)
  return buffer[0] % size
}

export default function generatePassword(configuration: pwConfiguration): passwordElement {
  let generatedPassword: string = ''

  const characterGroups: string[] = []

  if (configuration.upperLetters) characterGroups.push(passwordCharacters.upperLetters)
  if (configuration.lowerLetters) characterGroups.push(passwordCharacters.lowerLetters)
  if (configuration.digits) characterGroups.push(passwordCharacters.digits)
  if (configuration.specialCharacters) characterGroups.push(passwordCharacters.specialCharacters)
  if (characterGroups.length === 0 && configuration.passwordLength > 0) {
    throw new Error('Enable at least one character type to generate a password')
  }

  let i = 0

  while (i < configuration.passwordLength) {
    const characters = characterGroups[getRandomIndex(characterGroups.length)]
    generatedPassword += characters[getRandomIndex(characters.length)]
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
