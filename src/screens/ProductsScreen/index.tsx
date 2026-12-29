import { useCallback, useEffect, useRef, useState } from 'react';
import { FlatList, RefreshControl, View } from 'react-native';
import { fetchProducts } from '../../api/products';
import { catalogStyles } from '../../components/catalogStyles';
import { ProductRow } from '../../components/ProductRow';
import { Status } from '../../components/Status';
import { useFavorites } from '../../contexts/FavoritesContext';
import { copy } from '../../copy';
import type { OpenProduct } from '../../navigations/types';
import { colors } from '../../theme';
import type { Product } from '../../types/product';

type RequestStatus = 'loading' | 'refreshing' | 'ready' | 'error';

export function ProductsScreen({ onOpen }: { onOpen: OpenProduct }) {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [status, setStatus] = useState<RequestStatus>('loading');
  const request = useRef<AbortController | null>(null);
  const favorites = useFavorites();

  const load = useCallback(async (nextStatus: 'loading' | 'refreshing') => {
    if (request.current) return;
    const controller = new AbortController();
    request.current = controller;
    setStatus(nextStatus);

    try {
      const result = await fetchProducts(controller.signal);
      if (controller.signal.aborted) return;
      setProducts(result);
      setStatus('ready');
    } catch {
      if (!controller.signal.aborted) setStatus('error');
    } finally {
      if (request.current === controller) request.current = null;
    }
  }, []);

  useEffect(() => {
    void load('loading');
    return () => {
      request.current?.abort();
      request.current = null;
    };
  }, [load]);

  if (!products) {
    return (
      <View style={catalogStyles.empty}>
        {status === 'error' ? (
          <Status title={copy.loadError} retry={() => void load('loading')} />
        ) : (
          <Status title={copy.loading} loading />
        )}
      </View>
    );
  }

  return (
    <FlatList
      accessibilityLabel={copy.products}
      data={products}
      keyExtractor={product => String(product.id)}
      contentContainerStyle={catalogStyles.list}
      refreshControl={
        <RefreshControl
          refreshing={status === 'refreshing'}
          onRefresh={() => void load('refreshing')}
          tintColor={colors.accent}
          colors={[colors.accent]}
        />
      }
      ListHeaderComponent={status === 'error' ? (
        <Status title={copy.refreshError} retry={() => void load('refreshing')} />
      ) : undefined}
      ListEmptyComponent={
        <View style={catalogStyles.empty}><Status title={copy.emptyProducts} /></View>
      }
      renderItem={({ item }) => (
        <ProductRow
          product={item}
          isFavorite={favorites.products.has(item.id)}
          onOpen={() => onOpen(item)}
        />
      )}
    />
  );
}
