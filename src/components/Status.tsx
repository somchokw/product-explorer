import { AppText } from './AppText';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { useLocalization } from '../localization';
import { darkColors, lightColors, space, useAppearance, type Palette } from '../theme';

type Props = { title: string; hint?: string; loading?: boolean; retry?: () => void; action?: { label: string; onPress: () => void } };

export function Status({ title, hint, loading, retry, action }: Props) {
  const { colors, dark } = useAppearance();
  const { copy } = useLocalization();
  const styles = dark ? palettes.dark : palettes.light;

  const button = action ?? (retry && { label: copy.retry, onPress: retry });

  return (
    <View style={styles.container}>
      {loading && <ActivityIndicator color={colors.accent} />}
      <AppText accessibilityLiveRegion="polite" weight="semibold" style={styles.title}>{title}</AppText>
      {hint && <AppText style={styles.hint}>{hint}</AppText>}
      {button && (
        <Pressable accessibilityRole="button" onPress={button.onPress} style={styles.button}>
          <AppText weight="bold" style={styles.label}>{button.label}</AppText>
        </Pressable>
      )}
    </View>
  );
}

const createStyles = (colors: Palette) => StyleSheet.create({
  container: { alignItems: 'center', gap: space.sm, padding: space.lg },
  title: { color: colors.ink, fontSize: 16, textAlign: 'center' },
  hint: { color: colors.secondary, textAlign: 'center' },
  button: {
    backgroundColor: colors.accent,
    borderRadius: 10,
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: space.lg,
  },
  label: { color: colors.onAccent },
});

const palettes = { light: createStyles(lightColors), dark: createStyles(darkColors) };
