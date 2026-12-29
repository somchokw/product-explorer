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
  canvas: '#111A16',
  surface: '#1A2721',
  ink: '#EFF8F2',
  secondary: '#AAC0B4',
  accent: '#82D8B1',
  tint: '#243E32',
  border: '#334C3F',
  onAccent: '#11271C',
  imageCanvas: '#FFFFFF',
};

export function useAppearance() {
  const dark = useColorScheme() === 'dark';
  return { dark, colors: dark ? darkColors : lightColors };
}

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };
