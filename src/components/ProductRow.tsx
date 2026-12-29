import { Heart, HeartOff } from 'lucide-react-native';
import { AppText } from './AppText';
import { Pressable, StyleSheet, View } from 'react-native';
import { useLocalization } from '../localization';
import { darkColors, lightColors, space, useAppearance, type Palette } from '../theme';
import type { Product } from '../types/product';
import { ProductImage } from './ProductImage';

type Props = {
  product: Product;
  isFavorite: boolean;
  onOpen: () => void;
  onRemove?: () => void;
};

export function ProductRow({ product, isFavorite, onOpen, onRemove }: Props) {
  const { dark, colors } = useAppearance();
  const { copy, formatPrice } = useLocalization();
  const styles = dark ? palettes.dark : palettes.light;
  const price = formatPrice(product.price);

  return (
    <View style={styles.card}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={copy.openProduct(product.title, price)}
        accessibilityHint={isFavorite ? copy.favorites : undefined}
        onPress={onOpen}
        style={({ pressed }) => [styles.product, pressed && styles.pressed]}
      >
        <ProductImage uri={product.image} style={styles.image} />
        <View style={styles.info}>
          <AppText weight="semibold" style={styles.title}>{product.title}</AppText>
          <AppText weight="bold" style={styles.price}>{price}</AppText>
        </View>
        {isFavorite && !onRemove && <Heart size={18} color={colors.accent} fill={colors.accent} />}
      </Pressable>
      {onRemove && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={copy.removeProduct(product.title)}
          onPress={onRemove}
          style={({ pressed }) => [styles.remove, pressed && styles.pressed]}
        >
          <HeartOff size={20} color={colors.accent} />
        </Pressable>
      )}
    </View>
  );
}

const createStyles = (colors: Palette) => StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },
  product: { flex: 1, flexDirection: 'row', alignItems: 'center', padding: space.md, gap: space.md },
  image: { width: 66, height: 74, borderWidth: 1, borderColor: colors.border },
  info: { flex: 1, gap: space.xs },
  title: { color: colors.ink, fontSize: 15, lineHeight: 21 },
  price: { color: colors.accent, fontSize: 16 },
  remove: { minWidth: 48, minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  pressed: { backgroundColor: colors.tint },
});

const palettes = { light: createStyles(lightColors), dark: createStyles(darkColors) };
