import { useColorScheme } from 'react-native';

export const lightColors = {
  canvas: '#F5F7F6',
  surface: '#FFFFFF',
  ink: '#162821',
  secondary: '#50645B',
  accent: '#126448',
  tint: '#E1F0E8',
  border: '#DCE5E0',
  onAccent: '#FFFFFF',
  imageCanvas: '#FFFFFF',
};

export type Palette = typeof lightColors;

export const darkColors: Palette = {
  canvas: '#1C1C1E',
  surface: '#2C2C2E',
  ink: '#F5F5F7',
  secondary: '#ABABB0',
  accent: '#66B8FF',
  tint: '#102A46',
  border: '#3A3A3C',
  onAccent: '#102033',
  imageCanvas: '#FFFFFF',
};

export function useAppearance() {
  const dark = useColorScheme() === 'dark';
  return { dark, colors: dark ? darkColors : lightColors };
}

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };
