import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { pwConfiguration } from '../utils/password/types'

const defaultConfiguration: pwConfiguration = {
  passwordLength: 16,
  lowerLetters: true,
  upperLetters: true,
  digits: true,
  specialCharacters: true
}

const getInitialState = (): pwConfiguration => {
    const savedConfig = localStorage.getItem('pwConfiguration')
    if (savedConfig) {
        try {
            return JSON.parse(savedConfig)
        } catch {
            return defaultConfiguration
        }
    }
    return defaultConfiguration
}

const initialState = getInitialState()

const configurationSlice = createSlice({
    name: 'configuration',
    initialState,
    reducers: {
        updateConfiguration: (state, action: PayloadAction<pwConfiguration>) => {
            const newConfig = {...state, ...action.payload }
            localStorage.setItem('pwConfiguration', JSON.stringify(newConfig))
            return newConfig
        }
    }
})

export const {updateConfiguration} = configurationSlice.actions
export default configurationSlice.reducer