import { useContext, useRef, useState } from 'react';
import { Maximize2, X } from 'lucide-react-native';
import { Image, Modal, Platform, Pressable, ScrollView, StatusBar, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import ImageViewing from 'react-native-image-viewing';
import { initialWindowMetrics, SafeAreaInsetsContext } from 'react-native-safe-area-context';
import { useLocalization } from '../localization';
import { lightColors, space } from '../theme';
import { IconButton } from './common/IconButton';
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
  const header = () => (
    <View pointerEvents="box-none" style={[styles.header, { paddingTop: headerPadding }]}>
      <IconButton label={copy.closeImage} onPress={close} style={styles.close}>
        <X size={24} color={lightColors.surface} />
      </IconButton>
    </View>
  );

  return (
    <>
      <ProductImage
        uri={uri}
        style={style}
        onPress={() => setVisible(true)}
        accessibilityLabel={copy.openImage(title)}
        indicator={<Maximize2 size={18} color={lightColors.ink} />}
      />
      {visible && (Platform.OS === 'ios' ? (
        <CenteredIOSViewer uri={uri} onClose={close} header={header()} />
      ) : (
        <ImageViewing
          images={[{ uri }]}
          imageIndex={0}
          visible
          onRequestClose={close}
          presentationStyle="fullScreen"
          doubleTapToZoomEnabled
          swipeToCloseEnabled
          HeaderComponent={header}
        />
      ))}
    </>
  );
}

function CenteredIOSViewer({ uri, header, onClose }: {
  uri: string;
  header: React.ReactNode;
  onClose: () => void;
}) {
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [sourceSize, setSourceSize] = useState<{ width: number; height: number }>();
  const scroll = useRef<ScrollView>(null);
  const zoom = useRef(1);
  const lastTap = useRef(0);
  const scale = sourceSize ? Math.min(size.width / sourceSize.width, size.height / sourceSize.height) : 0;
  const imageSize = sourceSize
    ? { width: sourceSize.width * scale, height: sourceSize.height * scale }
    : size;

  return (
    <Modal animationType="fade" presentationStyle="fullScreen" onRequestClose={onClose}>
      <View style={styles.viewer} onLayout={({ nativeEvent: { layout } }) => {
        setSize({ width: layout.width, height: layout.height });
      }}>
        <ScrollView
          ref={scroll}
          style={StyleSheet.absoluteFill}
          contentInsetAdjustmentBehavior="never"
          automaticallyAdjustContentInsets={false}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          maximumZoomScale={3}
          alwaysBounceVertical
          scrollEventThrottle={16}
          onScroll={({ nativeEvent }) => { zoom.current = nativeEvent.zoomScale; }}
          onScrollEndDrag={({ nativeEvent }) => {
            if (nativeEvent.zoomScale > 1) return;
            if (Math.abs(nativeEvent.velocity?.y ?? 0) > 1.55) {
              onClose();
              return;
            }
            scroll.current?.scrollTo({ x: 0, y: 0, animated: true });
          }}
        >
          <Pressable collapsable={false} style={size} onPress={({ nativeEvent }) => {
            const now = Date.now();
            if (now - lastTap.current > 300) {
              lastTap.current = now;
              return;
            }
            lastTap.current = 0;
            const scale = zoom.current > 1 ? 1 : 2;
            const width = size.width / scale;
            const height = size.height / scale;
            scroll.current?.scrollResponderZoomTo({
              x: Math.max(0, Math.min(size.width - width, nativeEvent.locationX - width / 2)),
              y: Math.max(0, Math.min(size.height - height, nativeEvent.locationY - height / 2)),
              width,
              height,
              animated: true,
            });
          }}>
            <Image
              source={{ uri }}
              resizeMode="contain"
              style={{
                ...imageSize,
                position: 'absolute',
                left: (size.width - imageSize.width) / 2,
                top: (size.height - imageSize.height) / 2,
              }}
              onLoad={({ nativeEvent: { source } }) => {
                if (source.width > 0 && source.height > 0) {
                  setSourceSize({ width: source.width, height: source.height });
                }
              }}
            />
          </Pressable>
        </ScrollView>
        <View pointerEvents="box-none" style={styles.viewerHeader}>{header}</View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  viewer: { flex: 1, backgroundColor: '#000000' },
  viewerHeader: { position: 'absolute', top: 0, left: 0, right: 0 },
  header: { alignItems: 'flex-end', paddingHorizontal: space.lg },
  close: {
    borderRadius: 22,
    backgroundColor: '#282828',
  },
});
