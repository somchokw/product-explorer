import { useState } from 'react';
import { RefreshControl, View } from 'react-native';
import { ProductList } from '../../components/catalog/ProductList';
import { Status } from '../../components/Status';
import { useLocalization } from '../../localization';
import type { OpenProduct } from '../../navigations/types';
import { useAppearance } from '../../theme';
import { useProductsViewModel } from '../../viewModels/useProductsViewModel';
import { CatalogOptions } from './components/CatalogOptions';
import { catalogToolbarHeight, optionStyles } from './styles';

export function ProductsScreen({ onOpen, bottomInset, nativeTabBar, glassSheet }: { onOpen: OpenProduct; bottomInset?: number; nativeTabBar?: boolean; glassSheet?: boolean }) {
  const { colors, dark } = useAppearance();
  const { copy, locale } = useLocalization();
  const viewModel = useProductsViewModel(locale);
  const { products, favorites, hasError, refreshing, reload, category, setCategory } = viewModel;
  const [sheet, setSheet] = useState<'category' | 'sort' | null>(null);
  const styles = dark ? optionStyles.dark : optionStyles.light;

  if (!products) {
    return (
      <View style={styles.empty}>
        {hasError ? (
          <Status title={copy.loadError} retry={reload} />
        ) : (
          <Status title={copy.loading} loading />
        )}
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <ProductList
        accessibilityLabel={copy.products}
        products={products}
        topInset={catalogToolbarHeight}
        bottomInset={bottomInset}
        nativeTabBar={nativeTabBar}
        onOpen={onOpen}
        isFavorite={product => favorites.has(product.id)}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            progressViewOffset={catalogToolbarHeight}
            onRefresh={reload}
            tintColor={colors.accent}
            colors={[colors.accent]}
          />
        }
        ListHeaderComponent={hasError ? (
          <Status title={copy.refreshError} retry={reload} />
        ) : undefined}
        emptyState={category === null ? (
          <Status title={copy.emptyProducts} />
        ) : (
          <Status
            title={copy.noMatches}
            action={{ label: copy.clearFilter, onPress: () => setCategory(null) }}
          />
        )}
      />
      <CatalogOptions
        sheet={sheet}
        openSheet={setSheet}
        category={category}
        categories={viewModel.categories}
        selectCategory={setCategory}
        sort={viewModel.sort}
        selectSort={viewModel.setSort}
        glass={glassSheet}
      />
    </View>
  );
}
