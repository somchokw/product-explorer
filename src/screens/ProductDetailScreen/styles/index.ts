import { StyleSheet } from 'react-native';
import { colors, space } from '../../../theme';

export const styles = StyleSheet.create({
  content: { padding: space.lg, paddingBottom: space.xxl, gap: space.lg },
  image: { height: 250, borderWidth: 1, borderColor: colors.border, padding: space.xl },
  summary: { gap: space.sm },
  category: { color: colors.accent, fontWeight: '600', fontSize: 14 },
  title: { color: colors.ink, fontSize: 26, fontWeight: '700' },
  price: { color: colors.accent, fontSize: 22, fontWeight: '700' },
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
  buttonLabel: { color: colors.surface, fontWeight: '700', textAlign: 'center' },
  savedLabel: { color: colors.accent },
  heading: { color: colors.ink, fontWeight: '700', fontSize: 18 },
  description: { color: colors.secondary, lineHeight: 23, fontSize: 16 },
});
