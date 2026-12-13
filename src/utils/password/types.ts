export interface pwConfiguration {
    passwordLength: number
    lowerLetters: boolean
    upperLetters: boolean
    digits: boolean
    specialCharacters: boolean
  }

export interface passwordElement {
  id: string
  length: number
  password: string;
  timestamp: number
}
export type passwordHistory = passwordElement[]

export type onConfigurationChange = (config: pwConfiguration) => void

export interface passwordFilters {
  text?: string
  length?: string | null
  from?: string | null
  to?: string | null
}

export type password = string
