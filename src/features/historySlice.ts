import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { passwordElement, passwordHistory } from '../utils/types'

const emptyHistory: passwordHistory = []

const getInitialState = (): passwordHistory => {
  const savedHistory = localStorage.getItem('pwHistory')
  if (savedHistory) {
      try {
          return JSON.parse(savedHistory)
      } catch {
          return emptyHistory
      }
  }
  return emptyHistory
}

const initialState: passwordHistory = getInitialState()

const updateLocalStorage = (state: passwordHistory):void => localStorage.setItem('pwHistory', JSON.stringify(state))


const passwordSlice = createSlice({
  name: 'history',
  initialState,
  reducers: {
    addToHistory: (state, action: PayloadAction<passwordElement>) => {
      state.push(action.payload)
      updateLocalStorage(state)
    },
    deleteFromHistory: (state, action: PayloadAction<passwordElement>) => {
      const filteredState = state.filter(password => password.id !== action.payload.id)
      updateLocalStorage(filteredState)
      return filteredState

    },
    toggleFavorite: (state, action: PayloadAction<passwordElement>) => {
      const pass = state.find(pass => pass.id === action.payload.id)
      if (pass) {
        pass.favorite =!pass.favorite
        updateLocalStorage(state)
      }
    }
  },
})

export const { addToHistory, deleteFromHistory, toggleFavorite } = passwordSlice.actions
export default passwordSlice.reducer
