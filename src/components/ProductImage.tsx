import { AppText } from './AppText';
import { useState, type ReactNode } from 'react';
import { Image, Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useLocalization } from '../localization';
import { lightColors, space } from '../theme';

type Props = {
  uri: string;
  style: StyleProp<ViewStyle>;
  onPress?: () => void;
  accessibilityLabel?: string;
  indicator?: ReactNode;
};

export function ProductImage(props: Props) {
  return <ImageContent key={props.uri} {...props} />;
}

function ImageContent({ uri, style, onPress, accessibilityLabel, indicator }: Props) {
  const { copy } = useLocalization();
  const [failed, setFailed] = useState(false);
  const unavailable = failed || !uri;
  const frameStyle = [styles.frame, style];

  if (unavailable) {
    return (
      <View style={frameStyle}>
        <AppText style={styles.fallback}>{copy.imageUnavailable}</AppText>
      </View>
    );
  }

  const image = (
    <Image source={{ uri }} resizeMode="contain" style={styles.image} onError={() => setFailed(true)} />
  );

  if (!onPress) return <View style={frameStyle}>{image}</View>;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={frameStyle}
    >
      {image}
      <View pointerEvents="none" style={styles.indicator}>{indicator}</View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  frame: {
    backgroundColor: lightColors.imageCanvas,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    padding: space.sm,
  },
  image: { width: '100%', height: '100%' },
  indicator: {
    position: 'absolute',
    top: space.md,
    right: space.md,
    padding: space.sm,
    borderRadius: 10,
    backgroundColor: lightColors.canvas,
    borderColor: lightColors.border,
    borderWidth: 1,
  },
  fallback: { color: lightColors.secondary, textAlign: 'center', fontSize: 12 },
});
