import { FlatList, View } from 'react-native';
import { catalogStyles } from '../../components/catalogStyles';
import { ProductRow } from '../../components/ProductRow';
import { Status } from '../../components/Status';
import { useFavorites } from '../../contexts/FavoritesContext';
import { copy } from '../../copy';
import type { OpenProduct } from '../../navigations/types';

export function FavoritesScreen({ onOpen }: { onOpen: OpenProduct }) {
  const { products, toggleFavorite } = useFavorites();

  return (
    <FlatList
      data={Array.from(products.values())}
      keyExtractor={product => String(product.id)}
      contentContainerStyle={catalogStyles.list}
      ListEmptyComponent={
        <View style={catalogStyles.empty}>
          <Status title={copy.emptyFavorites} hint={copy.emptyFavoritesHint} />
        </View>
      }
      renderItem={({ item }) => (
        <ProductRow
          product={item}
          isFavorite
          onOpen={() => onOpen(item)}
          onRemove={() => toggleFavorite(item)}
        />
      )}
    />
  );
}
