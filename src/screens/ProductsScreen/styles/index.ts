import { StyleSheet } from 'react-native';
import { darkColors, lightColors, space, type Palette } from '../../../theme';

const createStyles = (colors: Palette) => StyleSheet.create({
  screen: { flex: 1 },
  empty: { flexGrow: 1, justifyContent: 'center' },
  toolbar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1,
    height: catalogToolbarHeight,
    flexDirection: 'row',
    gap: space.sm,
    paddingHorizontal: space.lg,
    paddingTop: space.sm,
  },
  toolbarFade: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: -space.lg,
    experimental_backgroundImage:
      `linear-gradient(to bottom, ${colors.surface} 0%, ${colors.surface}E6 32%, ${colors.surface}66 70%, ${colors.surface}00 100%)`,
  },
  control: {
    flex: 1,
    height: controlHeight,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: space.sm,
    backgroundColor: `${colors.surface}99`,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.sm,
  },
  controlText: { color: colors.ink, flexShrink: 1 },
  activeControl: { backgroundColor: `${colors.tint}99`, borderColor: colors.accent },
  option: {
    padding: space.md,
    minHeight: 48,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: space.sm,
    marginBottom: space.xs,
  },
  optionText: { color: colors.ink, flexShrink: 1 },
  selected: { backgroundColor: colors.tint, borderColor: colors.accent },
});

const controlHeight = 44;
export const catalogToolbarHeight = controlHeight + space.sm * 2;
export const optionStyles = { light: createStyles(lightColors), dark: createStyles(darkColors) };
