import { useFavorites } from '../contexts/FavoritesContext';
import type { Product } from '../types/product';

export function useProductDetailViewModel(product: Product) {
  const { products, toggleFavorite } = useFavorites();
  return { isFavorite: products.has(product.id), toggleFavorite: () => toggleFavorite(product) };
}
