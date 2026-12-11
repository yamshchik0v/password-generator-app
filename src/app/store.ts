import { configureStore } from "@reduxjs/toolkit";
import configurationReducer from '../features/configurationSlice';
import themeReducer from '../features/themeSlice'

export const store = configureStore({
    reducer: {
        configuration: configurationReducer,
        theme: themeReducer
    },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch


