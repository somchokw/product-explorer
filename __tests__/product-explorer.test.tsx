import { fireEvent, render, screen } from '@testing-library/react-native';
import { Image, RefreshControl } from 'react-native';
import { FavoritesProvider } from '../src/contexts/FavoritesContext';
import { ProductsScreen } from '../src/screens/ProductsScreen';
import { FavoritesScreen } from '../src/screens/FavoritesScreen';
import { ProductDetailScreen } from '../src/screens/ProductDetailScreen';
import { ProductImage } from '../src/components/ProductImage';
import type { Product } from '../src/types/product';

const bag: Product = {
  id: 1,
  title: 'Canvas backpack',
  price: 29.95,
  description: 'A day bag.',
  category: 'bags',
  image: 'https://example.com/bag.png',
};
const hat: Product = { ...bag, id: 2, title: 'Canvas hat' };
const fetchMock = jest.spyOn(globalThis, 'fetch');

function respondWith(products: Product[]) {
  fetchMock.mockResolvedValueOnce({
    ok: true,
    json: async () => products,
  } as Response);
}

function renderCatalog() {
  const onOpen = jest.fn();
  const result = render(
    <FavoritesProvider><ProductsScreen onOpen={onOpen} /></FavoritesProvider>,
  );
  return { ...result, onOpen };
}

beforeEach(() => jest.useFakeTimers());
afterEach(() => {
  jest.useRealTimers();
  fetchMock.mockReset();
});
afterAll(() => fetchMock.mockRestore());

test('loads products and opens the selected item', async () => {
  respondWith([bag, hat]);
  const { onOpen } = renderCatalog();
  expect(screen.getByText('Loading products…')).toBeOnTheScreen();
  const selectedProduct = await screen.findByRole('button', { name: 'Canvas hat, $29.95' });
  fireEvent.press(selectedProduct);
  expect(onOpen).toHaveBeenCalledWith(hat);
  expect(fetchMock).toHaveBeenCalledWith('https://fakestoreapi.com/products', {
    signal: expect.anything(),
  });
});

test('shows a retry action when the API fails and recovers on retry', async () => {
  fetchMock.mockRejectedValueOnce(new Error('Offline'));
  respondWith([bag]);
  renderCatalog();
  expect(await screen.findByText('Could not load products.')).toBeOnTheScreen();
  fireEvent.press(screen.getByRole('button', { name: 'Retry' }));
  expect(await screen.findByText(bag.title)).toBeOnTheScreen();
});

test('shows the empty state for a successful empty response', async () => {
  respondWith([]);
  renderCatalog();
  expect(await screen.findByText('No products available')).toBeOnTheScreen();
});

test('keeps products after a failed refresh and replaces them after a successful retry', async () => {
  respondWith([bag]);
  fetchMock.mockRejectedValueOnce(new Error('Offline'));
  respondWith([hat]);
  const { UNSAFE_getByType } = renderCatalog();
  await screen.findByText(bag.title);
  fireEvent(UNSAFE_getByType(RefreshControl), 'refresh');
  expect(await screen.findByText('Could not refresh products.')).toBeOnTheScreen();
  expect(screen.getByText(bag.title)).toBeOnTheScreen();
  fireEvent.press(screen.getByRole('button', { name: 'Retry' }));
  expect(await screen.findByText(hat.title)).toBeOnTheScreen();
  expect(screen.queryByText(bag.title)).toBeNull();
});

test('makes a favorite visible to another screen and removes it from shared state', () => {
  render(
    <FavoritesProvider>
      <ProductDetailScreen route={{ key: 'detail', name: 'ProductDetail', params: { product: bag } }} />
      <FavoritesScreen onOpen={jest.fn()} />
    </FavoritesProvider>,
  );
  expect(screen.getByText('No favorites yet')).toBeOnTheScreen();
  expect(screen.getByText(bag.description)).toBeOnTheScreen();
  expect(screen.getByText(bag.category)).toBeOnTheScreen();
  fireEvent.press(screen.getByRole('button', { name: 'Add to favorites' }));
  expect(screen.getByRole('button', { name: 'Remove from favorites' })).toBeOnTheScreen();
  expect(screen.getByRole('button', { name: 'Canvas backpack, $29.95' })).toBeOnTheScreen();
  fireEvent.press(screen.getByRole('button', { name: 'Remove Canvas backpack from favorites' }));
  expect(screen.getByRole('button', { name: 'Add to favorites' })).toBeOnTheScreen();
  expect(screen.getByText('No favorites yet')).toBeOnTheScreen();
});

test('replaces a failed image with an informative placeholder', () => {
  const { UNSAFE_getByType } = render(<ProductImage uri={bag.image} style={{ height: 80 }} />);
  fireEvent(UNSAFE_getByType(Image), 'error', { nativeEvent: { error: 'Failed' } });
  expect(screen.getByText('Image unavailable')).toBeOnTheScreen();
});
