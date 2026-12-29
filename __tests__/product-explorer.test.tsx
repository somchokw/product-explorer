import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useLocales, type Locale } from 'expo-localization';
import { fireEvent, render, screen, userEvent } from '@testing-library/react-native';
import { Image, Platform, RefreshControl } from 'react-native';
import { FavoritesProvider } from '../src/contexts/FavoritesContext';
import { ProductsScreen } from '../src/screens/ProductsScreen';
import { FavoritesScreen } from '../src/screens/FavoritesScreen';
import { ProductDetailScreen } from '../src/screens/ProductDetailScreen';
import { ProductImage } from '../src/components/ProductImage';
import type { Product } from '../src/types/product';

jest.mock('lucide-react-native', () => ({
  Heart: () => null,
  Maximize2: () => null,
  HeartOff: () => null,
  ListFilter: () => null,
  ArrowDownUp: () => null,
  Check: () => null,
  X: () => null,
}));

jest.mock('react-native-image-viewing', () => ({
  __esModule: true,
  default: ({ HeaderComponent, visible }: { HeaderComponent: React.ComponentType; visible: boolean }) => (
    visible ? <HeaderComponent /> : null
  ),
}));

jest.mock('expo-localization', () => ({
  useLocales: jest.fn(() => [{ languageCode: 'en' }]),
}));

const bag: Product = {
  id: 1,
  title: 'Canvas backpack',
  price: 29.95,
  description: 'A day bag.',
  category: 'bags',
  image: 'https://example.com/bag.png',
};
const hat: Product = { ...bag, id: 2, title: 'Canvas hat' };
let fetchMock: jest.SpiedFunction<typeof globalThis.fetch>;

function respondWith(products: Product[]) {
  fetchMock.mockResolvedValueOnce({
    ok: true,
    json: async () => products,
  } as Response);
}

function renderCatalog() {
  const onOpen = jest.fn();
  const client = new QueryClient({ defaultOptions: { queries: { gcTime: Infinity } } });
  const result = render(
    <QueryClientProvider client={client}>
      <FavoritesProvider><ProductsScreen onOpen={onOpen} /></FavoritesProvider>
    </QueryClientProvider>,
  );
  return { ...result, onOpen };
}

beforeEach(() => {
  jest.useFakeTimers();
  fetchMock = jest.spyOn(globalThis, 'fetch');
});
afterEach(() => {
  jest.mocked(useLocales).mockReturnValue([{ languageCode: 'en' } as Locale]);
  jest.restoreAllMocks();
  jest.useRealTimers();
});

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

test('aborts a pending products request when the catalog unmounts', () => {
  fetchMock.mockImplementationOnce(() => new Promise<Response>(() => {}));
  const { unmount } = renderCatalog();
  const signal = fetchMock.mock.calls[0]?.[1]?.signal;
  expect(signal?.aborted).toBe(false);

  unmount();

  expect(signal?.aborted).toBe(true);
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

test('uses Thai interface copy and known category labels for a Thai device', () => {
  jest.mocked(useLocales).mockReturnValue([{ languageCode: 'th' } as Locale]);
  render(
    <FavoritesProvider>
      <ProductDetailScreen
        route={{
          key: 'detail',
          name: 'ProductDetail',
          params: { product: { ...bag, category: 'electronics' } },
        }}
      />
    </FavoritesProvider>,
  );
  expect(screen.getByText(bag.title)).toBeOnTheScreen();
  expect(screen.getByText('อิเล็กทรอนิกส์')).toBeOnTheScreen();
  expect(screen.getByRole('button', { name: 'เพิ่มในรายการโปรด' })).toBeOnTheScreen();
});

test('filters by category and sorts by price through the bottom sheets', async () => {
  const lamp: Product = { ...bag, id: 3, title: 'Desk lamp', category: 'electronics', price: 50 };
  const cable: Product = { ...lamp, id: 4, title: 'Charging cable', price: 10 };
  respondWith([bag, lamp, cable]);
  renderCatalog();
  await screen.findByText(bag.title);

  fireEvent.press(screen.getByRole('button', { name: 'Filter by category: Filter' }));
  fireEvent.press(screen.getByRole('radio', { name: 'Electronics' }));
  expect(screen.queryByText(bag.title)).toBeNull();

  fireEvent.press(screen.getByRole('button', { name: 'Sort products: Sort' }));
  fireEvent.press(screen.getByRole('radio', { name: 'Price: low to high' }));
  const rows = screen.getAllByRole('button', { name: /Desk lamp|Charging cable/ });
  expect(rows[0]).toHaveAccessibleName('Charging cable, $10.00');
  expect(rows[1]).toHaveAccessibleName('Desk lamp, $50.00');
  expect(fetchMock).toHaveBeenCalledTimes(1);
});

test('restores all products when the category filter is cleared', async () => {
  const charger: Product = { ...bag, id: 3, title: 'Charger', category: 'electronics' };
  respondWith([bag, charger]);
  renderCatalog();
  await screen.findByRole('button', { name: 'Canvas backpack, $29.95' });

  fireEvent.press(screen.getByRole('button', { name: 'Filter by category: Filter' }));
  fireEvent.press(screen.getByRole('radio', { name: 'Electronics' }));
  expect(screen.queryByRole('button', { name: 'Canvas backpack, $29.95' })).not.toBeOnTheScreen();

  fireEvent.press(screen.getByRole('button', { name: 'Filter by category: Electronics' }));
  fireEvent.press(screen.getByRole('radio', { name: 'All categories' }));
  expect(screen.getByRole('button', { name: 'Canvas backpack, $29.95' })).toBeOnTheScreen();
  expect(screen.getByRole('button', { name: 'Charger, $29.95' })).toBeOnTheScreen();
  expect(fetchMock).toHaveBeenCalledTimes(1);
});

test('handles a successful HTTP response with invalid product data', async () => {
  fetchMock.mockResolvedValueOnce({
    ok: true, json: async () => [{ ...bag, price: 'invalid' }],
  } as Response);
  renderCatalog();
  expect(await screen.findByText('Could not load products.')).toBeOnTheScreen();
  expect(screen.getByRole('button', { name: 'Retry' })).toBeOnTheScreen();
});


test('opens and closes the full-screen product image on Android', () => {
  jest.replaceProperty(Platform, 'OS', 'android');
  render(
    <FavoritesProvider>
      <ProductDetailScreen route={{ key: 'detail', name: 'ProductDetail', params: { product: bag } }} />
    </FavoritesProvider>,
  );
  expect(screen.queryByRole('button', { name: 'Close image' })).toBeNull();
  fireEvent.press(screen.getByRole('button', { name: 'Open full-screen image of Canvas backpack' }));
  fireEvent.press(screen.getByRole('button', { name: 'Close image' }));
  expect(screen.queryByRole('button', { name: 'Close image' })).toBeNull();
  expect(screen.getByText(bag.title)).toBeOnTheScreen();
});

test('shows a recoverable error for a non-successful HTTP status', async () => {
  const json = jest.fn();
  fetchMock.mockResolvedValueOnce({ ok: false, status: 503, json } as unknown as Response);
  respondWith([bag]);
  renderCatalog();

  expect(await screen.findByText('Could not load products.')).toBeOnTheScreen();
  expect(json).not.toHaveBeenCalled();
  fireEvent.press(screen.getByRole('button', { name: 'Retry' }));
  expect(await screen.findByText(bag.title)).toBeOnTheScreen();
});

test('clears a selected category that disappears on refresh', async () => {
  const charger = { ...bag, id: 3, title: 'Charger', category: 'electronics' };
  respondWith([charger]);
  respondWith([bag]);
  const { UNSAFE_getByType } = renderCatalog();
  await screen.findByText(charger.title);

  fireEvent.press(screen.getByRole('button', { name: 'Filter by category: Filter' }));
  fireEvent.press(screen.getByRole('radio', { name: 'Electronics' }));
  fireEvent(UNSAFE_getByType(RefreshControl), 'refresh');

  expect(await screen.findByText('No products in this category')).toBeOnTheScreen();
  fireEvent.press(screen.getByRole('button', { name: 'Clear filter' }));
  expect(screen.getByText(bag.title)).toBeOnTheScreen();
  expect(fetchMock).toHaveBeenCalledTimes(2);
});

test('uses Thai labels for catalog controls and favorite rows', async () => {
  jest.mocked(useLocales).mockReturnValue([{ languageCode: 'th' } as Locale]);
  respondWith([bag]);
  const client = new QueryClient({ defaultOptions: { queries: { gcTime: Infinity } } });
  const user = userEvent.setup();
  render(
    <QueryClientProvider client={client}>
      <FavoritesProvider>
        <ProductsScreen onOpen={jest.fn()} />
        <ProductDetailScreen route={{ key: 'detail', name: 'ProductDetail', params: { product: bag } }} />
        <FavoritesScreen onOpen={jest.fn()} />
      </FavoritesProvider>
    </QueryClientProvider>,
  );

  expect(await screen.findByRole('button', { name: 'กรองตามหมวดหมู่: กรอง' })).toBeOnTheScreen();
  expect(screen.getByRole('button', { name: 'เรียงลำดับสินค้า: เรียงลำดับ' })).toBeOnTheScreen();
  const price = new Intl.NumberFormat('th-TH', { style: 'currency', currency: 'USD' }).format(bag.price);
  const rowName = `${bag.title} ราคา ${price}`;
  await user.press(screen.getByRole('button', { name: rowName }));
  await user.press(screen.getByRole('button', { name: 'เพิ่มในรายการโปรด' }));
  expect(screen.getAllByRole('button', { name: rowName })).toHaveLength(2);
  await user.press(screen.getByRole('button', { name: 'นำ Canvas backpack ออกจากรายการโปรด' }));
  expect(screen.getAllByRole('button', { name: rowName })).toHaveLength(1);
  await user.press(screen.getByRole('button', { name: 'เพิ่มในรายการโปรด' }));
  await user.press(screen.getByRole('button', { name: 'นำออกจากรายการโปรด' }));
  expect(screen.getByText('ยังไม่มีรายการโปรด')).toBeOnTheScreen();
});
