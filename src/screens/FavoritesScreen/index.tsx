import { FlatList, View } from 'react-native';
import { catalogStyles } from '../../components/catalogStyles';
import { ProductRow } from '../../components/ProductRow';
import { Status } from '../../components/Status';
import { useFavoritesViewModel } from '../../viewModels/useFavoritesViewModel';
import { useLocalization } from '../../localization';
import type { OpenProduct } from '../../navigations/types';

export function FavoritesScreen({ onOpen }: { onOpen: OpenProduct }) {
  const { favorites, removeFavorite } = useFavoritesViewModel();
  const { copy } = useLocalization();

  return (
    <FlatList
      data={favorites}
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
          onRemove={() => removeFavorite(item.id)}
        />
      )}
    />
  );
}
