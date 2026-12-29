import { Pressable, StyleSheet } from 'react-native';
import { space, useAppearance } from '../../theme';
import { AppText } from '../AppText';

type Props = {
  label: string;
  onPress: () => void;
  compact?: boolean;
  selected?: boolean;
};

export function ActionButton({ label, onPress, compact, selected }: Props) {
  const { colors } = useAppearance();

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        compact && styles.compact,
        { backgroundColor: selected ? colors.tint : colors.accent, borderColor: colors.accent },
        pressed && styles.pressed,
      ]}
    >
      <AppText weight="bold" style={[styles.label, { color: selected ? colors.accent : colors.onAccent }]}>
        {label}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: space.md,
  },
  compact: { minHeight: 44, borderRadius: 10, paddingVertical: 0, paddingHorizontal: space.lg },
  pressed: { opacity: 0.8 },
  label: { textAlign: 'center' },
});
