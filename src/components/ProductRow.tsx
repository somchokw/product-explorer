import { Pressable, StyleSheet, Text, View } from 'react-native';
import { copy } from '../copy';
import { colors, space } from '../theme';
import type { Product } from '../types/product';
import { ProductImage } from './ProductImage';

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
export function formatPrice(price: number) {
  return currency.format(price);
}

type Props = {
  product: Product;
  isFavorite: boolean;
  onOpen: () => void;
  onRemove?: () => void;
};

export function ProductRow({ product, isFavorite, onOpen, onRemove }: Props) {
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
          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.price}>{price}</Text>
        </View>
        {isFavorite && !onRemove && <Text style={styles.icon}>♥</Text>}
      </Pressable>
      {onRemove && (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={copy.removeProduct(product.title)}
          onPress={onRemove}
          style={({ pressed }) => [styles.remove, pressed && styles.pressed]}
        >
          <Text style={styles.icon}>♥</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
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
  title: { color: colors.ink, fontSize: 15, lineHeight: 21, fontWeight: '600' },
  price: { color: colors.accent, fontSize: 16, fontWeight: '700' },
  remove: { minWidth: 48, minHeight: 48, alignItems: 'center', justifyContent: 'center' },
  icon: { color: colors.accent, fontSize: 20 },
  pressed: { backgroundColor: colors.tint },
});
