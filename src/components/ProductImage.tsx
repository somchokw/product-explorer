import { useState } from 'react';
import { Image, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { copy } from '../copy';
import { colors, space } from '../theme';

export function ProductImage({ uri, style }: { uri: string; style: StyleProp<ViewStyle> }) {
  return <ImageContent key={uri} uri={uri} style={style} />;
}

function ImageContent({ uri, style }: { uri: string; style: StyleProp<ViewStyle> }) {
  const [failed, setFailed] = useState(false);

  return (
    <View style={[styles.frame, style]}>
      {failed || !uri ? (
        <Text style={styles.fallback}>{copy.imageUnavailable}</Text>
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
    backgroundColor: colors.surface,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    padding: space.sm,
  },
  image: { width: '100%', height: '100%' },
  fallback: { color: colors.secondary, textAlign: 'center', fontSize: 12 },
});
