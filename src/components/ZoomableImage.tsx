import { useContext, useState } from 'react';
import { Maximize2, X } from 'lucide-react-native';
import { Pressable, StatusBar, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import ImageViewing from 'react-native-image-viewing';
import { initialWindowMetrics, SafeAreaInsetsContext } from 'react-native-safe-area-context';
import { useLocalization } from '../localization';
import { lightColors, space } from '../theme';
import { ProductImage } from './ProductImage';

type Props = {
  uri: string;
  title: string;
  style: StyleProp<ViewStyle>;
};

export function ZoomableImage({ uri, title, style }: Props) {
  const [visible, setVisible] = useState(false);
  const { copy } = useLocalization();
  const insets = useContext(SafeAreaInsetsContext);
  const headerPadding = space.sm + Math.max(
    insets?.top ?? 0,
    initialWindowMetrics?.insets.top ?? 0,
    StatusBar.currentHeight ?? 0,
  );
  const close = () => setVisible(false);

  return (
    <>
      <ProductImage
        uri={uri}
        style={style}
        onPress={() => setVisible(true)}
        accessibilityLabel={copy.openImage(title)}
        indicator={<Maximize2 size={18} color={lightColors.ink} />}
      />
      {visible && (
        <ImageViewing
          images={[{ uri }]}
          imageIndex={0}
          visible
          onRequestClose={close}
          presentationStyle="fullScreen"
          doubleTapToZoomEnabled
          swipeToCloseEnabled
          HeaderComponent={() => (
            <View style={[styles.header, { paddingTop: headerPadding }]}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={copy.closeImage}
                onPress={close}
                style={styles.close}
              >
                <X size={24} color={lightColors.surface} />
              </Pressable>
            </View>
          )}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  header: { alignItems: 'flex-end', paddingHorizontal: space.lg },
  close: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
    backgroundColor: '#282828',
  },
});
