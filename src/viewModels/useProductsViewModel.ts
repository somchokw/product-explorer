import { useQuery } from '@tanstack/react-query';
import { useMemo, useState } from 'react';
import { fetchProducts } from '../api/products';
import { useFavorites } from '../contexts/FavoritesContext';
import { selectProducts, type CatalogSort } from './catalogOptions';

export function useProductsViewModel(locale: string) {
  const [category, setCategory] = useState<string | null>(null);
  const [sort, setSort] = useState<CatalogSort>('default');
  const { products: favorites } = useFavorites();
  const { data, isError, isFetching, isRefetching, refetch } = useQuery({
    queryKey: ['products'],
    queryFn: ({ signal }) => fetchProducts(signal),
    retry: false,
  });

  const categories = useMemo(() => {
    const distinct = new Set(data?.map(item => item.category));
    if (category !== null) distinct.add(category);
    return Array.from(distinct);
  }, [data, category]);
  const products = useMemo(
    () => data && selectProducts(data, category, sort, locale), [data, category, sort, locale],
  );

  return {
    products,
    category,
    categories,
    sort,
    setCategory,
    setSort,
    favorites,
    hasError: isError && !isFetching,
    refreshing: isRefetching,
    reload: () => void refetch({ cancelRefetch: false }),
  };
}
