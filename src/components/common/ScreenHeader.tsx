import { GlassView } from 'expo-glass-effect';
import { useContext } from 'react';
import { ArrowLeft } from 'lucide-react-native';
import { StyleSheet, View } from 'react-native';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import { useLocalization } from '../../localization';
import { space, useAppearance } from '../../theme';
import { AppText } from '../AppText';
import { IconButton } from './IconButton';

const HEADER_HEIGHT = 56;

export function useScreenHeaderHeight() {
  const insets = useContext(SafeAreaInsetsContext);
  return HEADER_HEIGHT + (insets?.top ?? 0);
}

type Props = {
  title: string;
  onBack?: () => void;
  glass?: boolean;
};

export function ScreenHeader({ title, onBack, glass }: Props) {
  const insets = useContext(SafeAreaInsetsContext);
  const { colors } = useAppearance();
  const { copy } = useLocalization();

  return (
    <View
      pointerEvents={glass ? 'box-none' : 'auto'}
      style={{ backgroundColor: glass ? 'transparent' : colors.surface, paddingTop: insets?.top ?? 0 }}
    >
      {glass && <GlassView pointerEvents="none" style={StyleSheet.absoluteFill} glassEffectStyle="regular" />}
      <View
        pointerEvents={glass ? 'box-none' : 'auto'}
        style={[
          styles.row,
          { paddingLeft: (insets?.left ?? 0) + space.lg, paddingRight: (insets?.right ?? 0) + space.lg },
        ]}
      >
        <View pointerEvents="box-none" style={styles.side}>
          {onBack && (
            <IconButton label={copy.back} onPress={onBack} style={styles.back}>
              <ArrowLeft size={20} color={colors.ink} />
            </IconButton>
          )}
        </View>
        <AppText
          accessibilityRole="header"
          numberOfLines={1}
          weight="bold"
          pointerEvents="none"
          style={[styles.title, { color: colors.ink }]}
        >
          {title}
        </AppText>
        <View pointerEvents="none" style={styles.side} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { height: HEADER_HEIGHT, flexDirection: 'row', alignItems: 'center', gap: space.xs },
  side: { width: 44 },
  back: { transform: [{ translateY: -2 }] },
  title: { flex: 1, fontSize: 20, textAlign: 'center' },
});
