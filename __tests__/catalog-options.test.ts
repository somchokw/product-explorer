import type { Product } from '../src/types/product';
import { selectProducts } from '../src/viewModels/catalogOptions';

const backpack: Product = {
  id: 1,
  title: 'Backpack',
  price: 30,
  description: 'A day bag.',
  category: 'bags',
  image: 'https://example.com/backpack.png',
};
const pouch: Product = { ...backpack, id: 2, title: 'Pouch', price: 10 };
const charger: Product = {
  ...backpack, id: 3, title: 'Charger', category: 'electronics', price: 20,
};
const products = [pouch, backpack, charger];

test.each([
  ['default', [2, 1, 3]],
  ['priceAscending', [2, 3, 1]],
  ['priceDescending', [1, 3, 2]],
  ['nameAscending', [1, 3, 2]],
] as const)('applies %s ordering without mutating the input', (sort, expectedIds) => {
  const input = [...products];

  expect(selectProducts(input, null, sort, 'en').map(product => product.id)).toEqual(expectedIds);
  expect(input.map(product => product.id)).toEqual([2, 1, 3]);
});

test('sorts only the products in the selected category', () => {
  expect(selectProducts(products, 'bags', 'priceDescending', 'en')).toEqual([backpack, pouch]);
});

test('returns an empty list when the category has no matches', () => {
  expect(selectProducts(products, 'shoes', 'default', 'en')).toEqual([]);
});
