import { AppText } from '../../components/AppText';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, ScrollView, View } from 'react-native';
import { ZoomableImage } from '../../components/ZoomableImage';
import { useProductDetailViewModel } from '../../viewModels/useProductDetailViewModel';
import { useLocalization } from '../../localization';
import { useAppearance } from '../../theme';
import type { RootStackParams } from '../../navigations/types';
import { detailStyles } from './styles';

type Props = Pick<NativeStackScreenProps<RootStackParams, 'ProductDetail'>, 'route'>;

export function ProductDetailScreen({ route }: Props) {
  const { product } = route.params;
  const { isFavorite, toggleFavorite } = useProductDetailViewModel(product);
  const { dark } = useAppearance();
  const { copy, formatCategory, formatPrice } = useLocalization();
  const styles = dark ? detailStyles.dark : detailStyles.light;

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <ZoomableImage uri={product.image} title={product.title} style={styles.image} />
      <View style={styles.summary}>
        <AppText weight="semibold" style={styles.category}>{formatCategory(product.category)}</AppText>
        <AppText accessibilityRole="header" weight="bold" style={styles.title}>{product.title}</AppText>
        <AppText weight="bold" style={styles.price}>{formatPrice(product.price)}</AppText>
      </View>
      <Pressable
        accessibilityRole="button"
        onPress={toggleFavorite}
        style={({ pressed }) => [styles.button, isFavorite && styles.saved, pressed && styles.pressed]}
      >
        <AppText weight="bold" style={[styles.buttonLabel, isFavorite && styles.savedLabel]}>
          {isFavorite ? copy.removeFavorite : copy.addFavorite}
        </AppText>
      </Pressable>
      <View style={styles.summary}>
        <AppText accessibilityRole="header" weight="bold" style={styles.heading}>{copy.description}</AppText>
        <AppText style={styles.description}>{product.description}</AppText>
      </View>
    </ScrollView>
  );
}
