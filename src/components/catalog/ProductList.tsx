import type { ReactElement } from 'react';
import { FlatList, StyleSheet, View, type FlatListProps } from 'react-native';
import { SafeAreaView } from 'react-native-screens/experimental';
import { space } from '../../theme';
import type { Product } from '../../types/product';
import { ProductRow } from '../ProductRow';

type Props = Pick<FlatListProps<Product>, 'accessibilityLabel' | 'refreshControl' | 'ListHeaderComponent' | 'style'> & {
  products: readonly Product[];
  topInset?: number;
  bottomInset?: number;
  nativeTabBar?: boolean;
  emptyState: ReactElement;
  onOpen: (product: Product) => void;
  isFavorite: (product: Product) => boolean;
  onRemove?: (id: number) => void;
};

export function ProductList({
  products, topInset = 0, bottomInset = 0, nativeTabBar, emptyState, onOpen, isFavorite, onRemove, style, ...listProps
}: Props) {
  return (
    <FlatList
      {...listProps}
      data={products}
      keyExtractor={product => String(product.id)}
      contentInsetAdjustmentBehavior="never"
      automaticallyAdjustContentInsets={false}
      style={[styles.viewport, style]}
      contentContainerStyle={[
        styles.list,
        { paddingTop: topInset + space.lg, paddingBottom: bottomInset + space.lg },
      ]}
      ListFooterComponent={nativeTabBar ? <SafeAreaView edges={{ bottom: true }} /> : undefined}
      ListEmptyComponent={<View style={styles.empty}>{emptyState}</View>}
      renderItem={({ item }) => (
        <ProductRow
          product={item}
          isFavorite={isFavorite(item)}
          onOpen={() => onOpen(item)}
          onRemove={onRemove && (() => onRemove(item.id))}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  viewport: { flex: 1, overflow: 'hidden' },
  list: { padding: space.lg, gap: space.md, flexGrow: 1 },
  empty: { flexGrow: 1, justifyContent: 'center' },
});
