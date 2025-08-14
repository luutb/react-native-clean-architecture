// src/store/loadingSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AppState, ThemeMode } from './appTypes';
import { darkTheme, lightTheme } from '../../../theme';

const initialState: AppState = {
    isLoading: false,
    mode: 'light',
    theme: lightTheme,
};

const appSlice = createSlice({
    name: 'app',
    initialState,
    reducers: {
        showLoading: (state) => {
            state.isLoading = true;
        },
        hideLoading: (state) => {
            state.isLoading = false;
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.isLoading = action.payload;
        },
        setThemeMode: (state, action: PayloadAction<ThemeMode>) => {
            state.mode = action.payload;
            state.theme = action.payload === 'light' ? lightTheme : darkTheme;
        },
        toggleTheme: (state) => {
            state.mode = state.mode === 'light' ? 'dark' : 'light';
            state.theme = state.mode === 'light' ? lightTheme : darkTheme;
        },
    },
});

export const { showLoading, hideLoading, setLoading, setThemeMode, toggleTheme } = appSlice.actions;
export default appSlice.reducer;
