export interface pwConfiguration {
    passwordLength: number
    lowerLetters: boolean
    upperLetters: boolean
    digits: boolean
    specialCharacters: boolean
  }

export enum passwordStrength {
  VERYWEAK = 1,
  WEAK,
  MEDIUM,
  HARD,
  VERYHARD
}
export interface passwordElement {
  id: string
  length: number
  password: string;
  timestamp: number
  favorite?: boolean
  strength?: passwordStrength
}
export type passwordHistory = passwordElement[]

export type onConfigurationChange = (config: pwConfiguration) => void

export interface passwordFilters {
  text?: string
  length?: string | null
  strengths?: passwordStrength[]
  favorite?: boolean
  from?: string | null
  to?: string | null
}

export type password = string