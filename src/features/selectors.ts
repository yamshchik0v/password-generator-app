import { RootState } from '../app/store'

export const selectConfiguration = (state: RootState) => state.configuration

export const selectIsAllSymbolsDisabled = (state: RootState): boolean => {
    const {lowerLetters, upperLetters, digits, specialCharacters} = state.configuration
    return !(lowerLetters || upperLetters || digits || specialCharacters)
}
export const selectIsAnySymbolDisabled = (state: RootState): boolean => {
    const {lowerLetters, upperLetters, digits, specialCharacters} = state.configuration
    return !(lowerLetters && upperLetters && digits && specialCharacters)
}

export const selectEnabledSymbolTypes = (state: RootState): string[] => {
    const { lowerLetters, upperLetters, digits, specialCharacters } = state.configuration
    const types = []
    if (lowerLetters) types.push('lowerLetters')
    if (upperLetters) types.push('upperLetters')
    if (digits) types.push('digits')
    if (specialCharacters) types.push('specialCharacters')
    return types
}

export const selectPasswordStrength = (state: RootState): number => {
    const enabledTypes = selectEnabledSymbolTypes(state)
    return enabledTypes.length
} 