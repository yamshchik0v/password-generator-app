import { Configuration } from './../types'
// — Types —

type charGetter = string

type passwordGenerator = (length: number, options: Options) => string

type Options = {
  upperLetters: boolean
  lowerLetters: boolean
  digits: boolean
  specialCharacters: boolean
}

// — Functions —

function getRandomInRange(a: number, b: number): number {
  return Math.floor(Math.random() * (b - a)) + a
}

function getRandomUpperLetter(): charGetter {
  const upperLetters: string = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  return upperLetters[getRandomInRange(0, upperLetters.length)]
}

function getRandomLowerLetter(): charGetter {
  const lowerLetters: string = 'abcdefghijklmnopqrstuvwxyz'
  return lowerLetters[getRandomInRange(0, lowerLetters.length)]
}

function getRandomDigit(): charGetter {
  return getRandomInRange(0, 9).toString()
}

function getRandomSpecialCharacter(): charGetter {
  const specialCharacters: string = '!@#$%^&*()-_=+[]{};:\'"\\|,<>./?`~'
  return specialCharacters[getRandomInRange(0, specialCharacters.length)]
}

export default function passwordGenerator(configuration: Configuration): string {
  let generatedPassword: string = ''

  const charGetters: (() => charGetter)[] = []

  if (configuration.upperLetters) charGetters.push(getRandomUpperLetter)
  if (configuration.lowerLetters) charGetters.push(getRandomLowerLetter)
  if (configuration.digits) charGetters.push(getRandomDigit)
  if (configuration.specialCharacters) charGetters.push(getRandomSpecialCharacter)

  let i = 0

  while (i < configuration.passwordLength) {
    generatedPassword += charGetters[getRandomInRange(0, charGetters.length)]()
    i++
  }

  return generatedPassword
}
