import type { pwConfiguration, passwordElement } from './types'
import { getEnabledCharacterGroups } from './passwordCharacters'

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

  const characterGroups = getEnabledCharacterGroups(configuration)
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
  }
}
