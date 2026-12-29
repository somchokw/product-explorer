import { BottomTabBarHeightContext } from '@react-navigation/bottom-tabs';
import { useContext } from 'react';
import { FlatList, View } from 'react-native';
import { catalogStyles } from '../../components/catalogStyles';
import { ProductRow } from '../../components/ProductRow';
import { Status } from '../../components/Status';
import { useFavoritesViewModel } from '../../viewModels/useFavoritesViewModel';
import { useLocalization } from '../../localization';
import { space } from '../../theme';
import type { OpenProduct } from '../../navigations/types';

export function FavoritesScreen({ onOpen, overlayTabBar }: { onOpen: OpenProduct; overlayTabBar?: boolean }) {
  const tabBarHeight = useContext(BottomTabBarHeightContext) ?? 0;
  const bottomPadding = space.lg + (overlayTabBar ? tabBarHeight : 0);
  const { favorites, removeFavorite } = useFavoritesViewModel();
  const { copy } = useLocalization();

  return (
    <FlatList
      data={favorites}
      keyExtractor={product => String(product.id)}
      contentContainerStyle={[catalogStyles.list, { paddingBottom: bottomPadding }]}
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
