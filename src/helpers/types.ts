export type Configuration = {
    passwordLength: number
    lowerLetters: boolean
    upperLetters: boolean
    digits: boolean
    specialCharacters: boolean
  }

export type password = string

export type passwordElement = {
  id: number
  password: password
  timestamp: number
  favorite?: boolean
}
export type passwordHistory = passwordElement[]

export type onConfigurationChange = (config: Configuration) => void