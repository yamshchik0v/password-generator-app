import { pwConfiguration } from './types'

export const validateConfiguration = (config: pwConfiguration) => {
  const allSymbolsDisabled = !config.lowerLetters && 
                            !config.upperLetters && 
                            !config.digits && 
                            !config.specialCharacters
  
  const enabledSymbolTypes = []
  if (config.lowerLetters) enabledSymbolTypes.push('lowerLetters')
  if (config.upperLetters) enabledSymbolTypes.push('upperLetters')
  if (config.digits) enabledSymbolTypes.push('digits')
  if (config.specialCharacters) enabledSymbolTypes.push('specialCharacters')
  
  const passwordStrength = enabledSymbolTypes.length
  
  return {
    allSymbolsDisabled,
    enabledSymbolTypes,
    passwordStrength,
    isValid: !allSymbolsDisabled
  }
} 