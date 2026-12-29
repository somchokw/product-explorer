import { AppText } from './AppText';
import { useState } from 'react';
import { Image, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useLocalization } from '../localization';
import { lightColors, space } from '../theme';

export function ProductImage({ uri, style }: { uri: string; style: StyleProp<ViewStyle> }) {
  return <ImageContent key={uri} uri={uri} style={style} />;
}

function ImageContent({ uri, style }: { uri: string; style: StyleProp<ViewStyle> }) {
  const { copy } = useLocalization();
  const [failed, setFailed] = useState(false);

  return (
    <View style={[styles.frame, style]}>
      {failed || !uri ? (
        <AppText style={styles.fallback}>{copy.imageUnavailable}</AppText>
      ) : (
        <Image
          source={{ uri }}
          resizeMode="contain"
          style={styles.image}
          onError={() => setFailed(true)}
        />
      )}
    </View>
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
  fallback: { color: lightColors.secondary, textAlign: 'center', fontSize: 12 },
});
