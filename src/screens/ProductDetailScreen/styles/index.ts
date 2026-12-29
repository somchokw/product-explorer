import { StyleSheet } from 'react-native';
import { darkColors, lightColors, space, type Palette } from '../../../theme';

const createStyles = (colors: Palette) => StyleSheet.create({
  content: { padding: space.lg, paddingBottom: space.xxl, gap: space.lg },
  image: { height: 250, borderWidth: 1, borderColor: colors.border, padding: space.xl },
  summary: { gap: space.sm },
  category: { color: colors.accent, fontSize: 14 },
  title: { color: colors.ink, fontSize: 26 },
  price: { color: colors.accent, fontSize: 22 },
  button: {
    minHeight: 48,
    backgroundColor: colors.accent,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    padding: space.md,
  },
  saved: { backgroundColor: colors.tint },
  pressed: { opacity: 0.8 },
  buttonLabel: { color: colors.onAccent, textAlign: 'center' },
  savedLabel: { color: colors.accent },
  heading: { color: colors.ink, fontSize: 18 },
  description: { color: colors.secondary, lineHeight: 23, fontSize: 16 },
});

export const detailStyles = { light: createStyles(lightColors), dark: createStyles(darkColors) };
