import { Theme } from "../../../theme";

export interface AppState {
    isLoading: boolean;
    mode: ThemeMode;
    theme: Theme;

}
export type ThemeMode = 'light' | 'dark';
