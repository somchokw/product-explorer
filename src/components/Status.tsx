import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { copy } from '../copy';
import { colors, space } from '../theme';

type Props = { title: string; hint?: string; loading?: boolean; retry?: () => void };

export function Status({ title, hint, loading, retry }: Props) {
  return (
    <View style={styles.container}>
      {loading && <ActivityIndicator color={colors.accent} />}
      <Text accessibilityLiveRegion="polite" style={styles.title}>{title}</Text>
      {hint && <Text style={styles.hint}>{hint}</Text>}
      {retry && (
        <Pressable accessibilityRole="button" onPress={retry} style={styles.button}>
          <Text style={styles.label}>{copy.retry}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', gap: space.sm, padding: space.lg },
  title: { color: colors.ink, fontSize: 16, textAlign: 'center', fontWeight: '600' },
  hint: { color: colors.secondary, textAlign: 'center' },
  button: {
    backgroundColor: colors.accent,
    borderRadius: 10,
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: space.lg,
  },
  label: { color: colors.surface, fontWeight: '700' },
});
