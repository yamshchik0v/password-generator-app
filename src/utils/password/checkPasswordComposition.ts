import { passwordCharacters, recommendedPasswordLength } from './passwordCharacters'
import { isCommonPassword } from './commonPasswords'

export function checkPasswordComposition(password: string, extendedList?: ReadonlySet<string>) {
  if (password === '') return null

  const characters = new Set(password)
  const includesFrom = (group: string) => [...group].some((character) => characters.has(character))

  return {
    length: password.length >= recommendedPasswordLength,
    lowerLetters: includesFrom(passwordCharacters.lowerLetters),
    upperLetters: includesFrom(passwordCharacters.upperLetters),
    digits: includesFrom(passwordCharacters.digits),
    specialCharacters: includesFrom(passwordCharacters.specialCharacters),
    commonPassword: isCommonPassword(password, extendedList),
  }
}
