import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { ProductImage } from '../../components/ProductImage';
import { formatPrice } from '../../components/ProductRow';
import { useFavorites } from '../../contexts/FavoritesContext';
import { copy } from '../../copy';
import type { RootStackParams } from '../../navigations/types';
import { styles } from './styles';

type Props = Pick<NativeStackScreenProps<RootStackParams, 'ProductDetail'>, 'route'>;

export function ProductDetailScreen({ route }: Props) {
  const { product } = route.params;
  const { products, toggleFavorite } = useFavorites();
  const isFavorite = products.has(product.id);

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <ProductImage uri={product.image} style={styles.image} />
      <View style={styles.summary}>
        <Text style={styles.category}>{product.category}</Text>
        <Text accessibilityRole="header" style={styles.title}>{product.title}</Text>
        <Text style={styles.price}>{formatPrice(product.price)}</Text>
      </View>
      <Pressable
        accessibilityRole="button"
        onPress={() => toggleFavorite(product)}
        style={({ pressed }) => [styles.button, isFavorite && styles.saved, pressed && styles.pressed]}
      >
        <Text style={[styles.buttonLabel, isFavorite && styles.savedLabel]}>
          {isFavorite ? copy.removeFavorite : copy.addFavorite}
        </Text>
      </Pressable>
      <View style={styles.summary}>
        <Text accessibilityRole="header" style={styles.heading}>{copy.description}</Text>
        <Text style={styles.description}>{product.description}</Text>
      </View>
    </ScrollView>
  );
}
