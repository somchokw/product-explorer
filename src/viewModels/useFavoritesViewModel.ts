import { useFavorites } from '../contexts/FavoritesContext';

export function useFavoritesViewModel() {
  const { products, removeFavorite } = useFavorites();
  return { favorites: Array.from(products.values()), removeFavorite };
}
