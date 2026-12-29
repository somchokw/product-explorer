import { ProductList } from '../../components/catalog/ProductList';
import { Status } from '../../components/Status';
import { useLocalization } from '../../localization';
import type { OpenProduct } from '../../navigations/types';
import { useFavoritesViewModel } from '../../viewModels/useFavoritesViewModel';

export function FavoritesScreen({ onOpen, bottomInset, nativeTabBar }: { onOpen: OpenProduct; bottomInset?: number; nativeTabBar?: boolean }) {
  const { favorites, removeFavorite } = useFavoritesViewModel();
  const { copy } = useLocalization();

  return (
    <ProductList
      products={favorites}
      bottomInset={bottomInset}
      nativeTabBar={nativeTabBar}
      emptyState={<Status title={copy.emptyFavorites} hint={copy.emptyFavoritesHint} />}
      onOpen={onOpen}
      isFavorite={() => true}
      onRemove={removeFavorite}
    />
  );
}
