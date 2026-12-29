import { GlassView } from 'expo-glass-effect';
import { X } from 'lucide-react-native';
import { useContext, type PropsWithChildren } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import { useLocalization } from '../../localization';
import { space, useAppearance } from '../../theme';
import { AppText } from '../AppText';
import { IconButton } from './IconButton';

type Props = PropsWithChildren<{
  title: string;
  onClose: () => void;
  glass?: boolean;
}>;

export function FloatingSheet({ title, onClose, glass, children }: Props) {
  const insets = useContext(SafeAreaInsetsContext);
  const { colors } = useAppearance();
  const { copy } = useLocalization();

  return (
    <Modal
      animationType="slide"
      presentationStyle="overFullScreen"
      transparent
      statusBarTranslucent
      navigationBarTranslucent
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} accessible={false} />
        <View
          accessibilityViewIsModal
          style={[
            styles.sheet,
            {
              backgroundColor: glass ? 'transparent' : colors.surface,
              borderColor: colors.border,
              marginBottom: space.md + (insets?.bottom ?? 0),
              marginLeft: space.md + (insets?.left ?? 0),
              marginRight: space.md + (insets?.right ?? 0),
            },
          ]}
        >
          {glass && <GlassView pointerEvents="none" glassEffectStyle="regular" style={styles.glass} />}
          <View style={styles.heading}>
            <AppText accessibilityRole="header" weight="bold" style={[styles.title, { color: colors.ink }]}>
              {title}
            </AppText>
            <IconButton label={copy.close} onPress={onClose}>
              <X size={20} color={colors.ink} />
            </IconButton>
          </View>
          <ScrollView bounces={false}>{children}</ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const radius = 24;
const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'flex-end' },
  sheet: {
    maxHeight: '75%',
    borderRadius: radius,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: space.md,
    paddingTop: space.xs,
    paddingBottom: space.sm,
    overflow: 'hidden',
  },
  glass: { ...StyleSheet.absoluteFill, borderRadius: radius },
  heading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontSize: 20, flex: 1 },
});
