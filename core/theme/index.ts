import { lightColors, darkColors } from './color';

export type Theme = {
  colors: typeof lightColors;
  spacing: (value: number) => number;
  radius : {};
  typography: {
    title: { fontSize: number; fontWeight: '700' };
    subtitle: { fontSize: number; fontWeight: '600' };
    body: { fontSize: number; fontWeight: '400' };
    caption: { fontSize: number; fontWeight: '400' };
  };
};

export const lightTheme: Theme = {
  colors: lightColors,
  spacing: (value) => value * 8,
  radius: {
    sm: 6,
    md: 10,
    lg: 14,
    full: 9999, // bo tròn hoàn toàn
  },
  typography: {
    title: { fontSize: 24, fontWeight: '700' },
    subtitle: { fontSize: 18, fontWeight: '600' },
    body: { fontSize: 16, fontWeight: '400' },
    caption: { fontSize: 12, fontWeight: '400' },
  },
};

export const darkTheme: Theme = {
  colors: darkColors,
  spacing: (value) => value * 8,
    radius: {
    sm: 6,
    md: 10,
    lg: 14,
    full: 9999, // bo tròn hoàn toàn
  },
  typography: {
    title: { fontSize: 24, fontWeight: '700' },
    subtitle: { fontSize: 18, fontWeight: '600' },
    body: { fontSize: 16, fontWeight: '400' },
    caption: { fontSize: 12, fontWeight: '400' },
  },
};
