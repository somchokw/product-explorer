import { BottomTabBarHeightContext } from '@react-navigation/bottom-tabs';
import { useContext, useState } from 'react';
import { FlatList, RefreshControl, View } from 'react-native';
import { catalogStyles } from '../../components/catalogStyles';
import { ProductRow } from '../../components/ProductRow';
import { Status } from '../../components/Status';
import { useLocalization } from '../../localization';
import type { OpenProduct } from '../../navigations/types';
import { space, useAppearance } from '../../theme';
import { useProductsViewModel } from '../../viewModels/useProductsViewModel';
import { CatalogOptions } from './components/CatalogOptions';
import { optionStyles } from './styles';

export function ProductsScreen({ onOpen, overlayTabBar }: { onOpen: OpenProduct; overlayTabBar?: boolean }) {
  const tabBarHeight = useContext(BottomTabBarHeightContext) ?? 0;
  const bottomPadding = space.lg + (overlayTabBar ? tabBarHeight : 0);
  const { colors, dark } = useAppearance();
  const { copy, locale } = useLocalization();
  const viewModel = useProductsViewModel(locale);
  const { products, favorites, hasError, refreshing, reload, category, setCategory } = viewModel;
  const [sheet, setSheet] = useState<'category' | 'sort' | null>(null);
  const styles = dark ? optionStyles.dark : optionStyles.light;

  if (!products) {
    return (
      <View style={catalogStyles.empty}>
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
      <CatalogOptions
        sheet={sheet}
        openSheet={setSheet}
        category={category}
        categories={viewModel.categories}
        selectCategory={setCategory}
        sort={viewModel.sort}
        selectSort={viewModel.setSort}
      />
      <FlatList
        accessibilityLabel={copy.products}
        data={products}
        keyExtractor={product => String(product.id)}
        contentContainerStyle={[catalogStyles.list, { paddingBottom: bottomPadding }]}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={reload}
            tintColor={colors.accent}
            colors={[colors.accent]}
          />
        }
        ListHeaderComponent={hasError ? (
          <Status title={copy.refreshError} retry={reload} />
        ) : undefined}
        ListEmptyComponent={
          <View style={catalogStyles.empty}>
            {category === null ? (
              <Status title={copy.emptyProducts} />
            ) : (
              <Status
                title={copy.noMatches}
                action={{ label: copy.clearFilter, onPress: () => setCategory(null) }}
              />
            )}
          </View>
        }
        renderItem={({ item }) => (
          <ProductRow
            product={item}
            isFavorite={favorites.has(item.id)}
            onOpen={() => onOpen(item)}
          />
        )}
      />
    </View>
  );
}
