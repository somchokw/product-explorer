import { act, renderHook } from '@testing-library/react-native';
import { FavoritesProvider, useFavorites } from '../src/contexts/FavoritesContext';

test('removing an absent favorite preserves the current state', () => {
  const { result } = renderHook(useFavorites, { wrapper: FavoritesProvider });
  const original = result.current.products;
  act(() => result.current.removeFavorite(1));
  expect(result.current.products).toBe(original);
  expect(result.current.products.size).toBe(0);
});

test('reports a missing favorites provider', () => {
  expect(() => renderHook(useFavorites)).toThrow('FavoritesProvider is missing');
});
