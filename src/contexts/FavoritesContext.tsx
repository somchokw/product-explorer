import { createContext, useContext, useState, type PropsWithChildren } from 'react';
import type { Product } from '../types/product';

type Favorites = {
  products: ReadonlyMap<number, Product>;
  toggleFavorite: (product: Product) => void;
  removeFavorite: (id: number) => void;
};

const FavoritesContext = createContext<Favorites | null>(null);

export function FavoritesProvider({ children }: PropsWithChildren) {
  const [products, setProducts] = useState<ReadonlyMap<number, Product>>(() => new Map());

  function toggleFavorite(product: Product) {
    setProducts(current => {
      const next = new Map(current);
      if (next.has(product.id)) next.delete(product.id);
      else next.set(product.id, product);
      return next;
    });
  }

  function removeFavorite(id: number) {
    setProducts(current => {
      if (!current.has(id)) return current;
      const next = new Map(current);
      next.delete(id);
      return next;
    });
  }

  return (
    <FavoritesContext.Provider value={{ products, toggleFavorite, removeFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const favorites = useContext(FavoritesContext);
  if (!favorites) throw new Error('FavoritesProvider is missing');
  return favorites;
}
