import type { Product } from '../types/product';

export const sortOptions = ['default', 'priceAscending', 'priceDescending', 'nameAscending'] as const;
export type CatalogSort = typeof sortOptions[number];

export function selectProducts(
  products: Product[],
  category: string | null,
  sort: CatalogSort,
  locale: string,
) {
  const matching = category === null ? [...products] : products.filter(item => item.category === category);

  switch (sort) {
    case 'priceAscending':
      return matching.sort((first, second) => first.price - second.price);
    case 'priceDescending':
      return matching.sort((first, second) => second.price - first.price);
    case 'nameAscending':
      return matching.sort((first, second) => first.title.localeCompare(second.title, locale));
    default:
      return matching;
  }
}
