import { act, fireEvent, render, renderHook, screen } from '@testing-library/react-native';
import { DarkTheme, NavigationContainer } from '@react-navigation/native';
import { isGlassEffectAPIAvailable, isLiquidGlassAvailable } from 'expo-glass-effect';
import { isRunningInExpoGo } from 'expo';
import { useFonts } from 'expo-font';
import { AccessibilityInfo, BackHandler, Platform, useColorScheme } from 'react-native';
import App from '../App';
import { FloatingSheet } from '../src/components/common/FloatingSheet';
import { ScreenHeader, useScreenHeaderHeight } from '../src/components/common/ScreenHeader';
import { darkColors } from '../src/theme';

jest.mock('expo', () => ({ ...jest.requireActual('expo'), isRunningInExpoGo: jest.fn(() => false) }));
jest.mock('expo-font', () => ({ useFonts: jest.fn() }));
jest.mock('expo-localization', () => ({ useLocales: () => [{ languageCode: 'en' }] }));
jest.mock('lucide-react-native', () => ({
  ArrowLeft: () => null, Maximize2: () => null, Grid2X2: () => null, Heart: () => null, HeartOff: () => null, X: () => null,
  ListFilter: () => null, ArrowDownUp: () => null, Check: () => null,
}));
jest.mock('react-native-image-viewing', () => () => null);
jest.mock('expo-glass-effect', () => ({
  GlassView: () => null,
  isGlassEffectAPIAvailable: jest.fn(() => false),
  isLiquidGlassAvailable: jest.fn(() => false),
}));
jest.mock('react-native-safe-area-context', () => {
  const mock = jest.requireActual('react-native-safe-area-context/jest/mock');
  return mock.default;
});

const product = {
  id: 1, title: 'Daypack', price: 20, category: 'bags',
  description: 'A small bag.', image: 'https://example.com/daypack.png',
};

function selectNativeTab(title: string) {
  const host = screen.root.find((node: { type: unknown }) => node.type === 'RNSTabsHostIOS');
  const tab = host.find((node: { type: unknown; props: { title?: string } }) =>
    node.type === 'RNSTabsScreenIOS' && node.props.title === title,
  );
  fireEvent(host, 'tabSelected', {
    nativeEvent: { selectedScreenKey: tab.props.screenKey, provenance: 1, actionOrigin: 'user', isRepeated: false },
  });
}

beforeEach(() => {
  jest.useFakeTimers();
  jest.mocked(isRunningInExpoGo).mockReturnValue(false);
  jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(true);
});

afterEach(() => {
  jest.restoreAllMocks();
  jest.useRealTimers();
});

test('keeps the splash visible for two seconds when fonts are ready', async () => {
  jest.mocked(useFonts).mockReturnValue([true, null]);
  jest.replaceProperty(Platform, 'OS', 'android');
  jest.spyOn(globalThis, 'fetch').mockResolvedValue({
    ok: true, json: async () => [product],
  } as Response);

  render(<App />);
  await act(async () => { jest.advanceTimersByTime(1999); });
  expect(screen.getByLabelText('Starting Product Explorer…')).toBeOnTheScreen();

  await act(async () => { jest.advanceTimersByTime(1); });
  expect(screen.queryByLabelText('Starting Product Explorer…')).toBeNull();
  expect(await screen.findByRole('button', { name: 'Daypack, $20.00' })).toBeOnTheScreen();
});

test('waits for fonts after the splash timer elapses, then opens an item from both tabs', async () => {
  jest.mocked(useFonts).mockReturnValue([false, null]);
  jest.replaceProperty(Platform, 'OS', 'android');
  jest.spyOn(globalThis, 'fetch').mockResolvedValue({
    ok: true, json: async () => [product],
  } as Response);
  const backHandler = jest.spyOn(BackHandler, 'addEventListener');
  const app = render(<App />);
  expect(screen.getByLabelText('Starting Product Explorer…')).toBeOnTheScreen();
  act(() => jest.advanceTimersByTime(2000));
  expect(screen.getByLabelText('Starting Product Explorer…')).toBeOnTheScreen();

  jest.mocked(useFonts).mockReturnValue([true, null]);
  app.rerender(<App />);
  fireEvent.press(await screen.findByRole('button', { name: 'Daypack, $20.00' }));
  expect(await screen.findByText('A small bag.')).toBeOnTheScreen();
  fireEvent.press(screen.getByRole('button', { name: 'Add to favorites' }));
  act(() => { backHandler.mock.lastCall?.[1]({ type: 'hardwareBackPress', timeStamp: Date.now() }); });
  fireEvent.press(await screen.findByRole('button', { name: 'Favorites' }));
  fireEvent.press(await screen.findByRole('button', { name: 'Daypack, $20.00' }));
  expect(await screen.findByRole('button', { name: 'Remove from favorites' })).toBeOnTheScreen();
  fireEvent.press(screen.getByRole('button', { name: 'Go back' }));
  expect(await screen.findByRole('button', { name: 'Daypack, $20.00' })).toBeOnTheScreen();
  expect(screen.queryByText(product.description)).toBeNull();
  expect(screen.queryByText('Loading products…')).toBeNull();
});

test('starts in dark mode with native glass tabs when custom fonts fail', async () => {
  jest.replaceProperty(Platform, 'OS', 'ios');
  jest.spyOn(Platform, 'Version', 'get').mockReturnValue('26.0');
  jest.spyOn(require('react-native') as { useColorScheme: typeof useColorScheme }, 'useColorScheme')
    .mockReturnValue('dark');
  jest.mocked(isGlassEffectAPIAvailable).mockReturnValue(true);
  jest.mocked(isLiquidGlassAvailable).mockReturnValue(true);
  jest.spyOn(AccessibilityInfo, 'isReduceTransparencyEnabled').mockResolvedValue(false);
  jest.mocked(useFonts).mockReturnValue([false, new Error('Font unavailable')]);
  jest.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: true, json: async () => [product] } as Response);

  render(<App />);
  expect(screen.getByLabelText('Starting Product Explorer…')).toBeOnTheScreen();
  await act(async () => { jest.advanceTimersByTime(2000); });
  expect(await screen.findByRole('button', { name: 'Daypack, $20.00' })).toBeOnTheScreen();
  expect(screen.UNSAFE_getByType(NavigationContainer).props.theme).toMatchObject({
    dark: true,
    colors: { background: darkColors.canvas, text: darkColors.ink },
    fonts: DarkTheme.fonts,
  });
  expect(isLiquidGlassAvailable).toHaveBeenCalled();
  selectNativeTab('Favorites');
  expect(await screen.findByText('No favorites yet')).toBeOnTheScreen();
  selectNativeTab('Products');
  fireEvent.press(await screen.findByRole('button', { name: 'Daypack, $20.00' }));
  expect(await screen.findByText(product.description)).toBeOnTheScreen();
  fireEvent.press(screen.getByRole('button', { name: 'Add to favorites' }));
  fireEvent.press(screen.getByRole('button', { name: 'Go back' }));
  selectNativeTab('Favorites');
  expect(await screen.findByRole('button', { name: 'Daypack, $20.00' })).toBeOnTheScreen();
});


test.each([
  ['26.0', true, true],
  ['26.0', false, false],
  ['25.0', true, false],
] as const)('chooses the Expo Go tab bar on iOS %s with glass preference %s', async (version, glass, floating) => {
  jest.replaceProperty(Platform, 'OS', 'ios');
  jest.spyOn(Platform, 'Version', 'get').mockReturnValue(version);
  jest.mocked(isRunningInExpoGo).mockReturnValue(true);
  jest.mocked(isGlassEffectAPIAvailable).mockReturnValue(glass);
  jest.mocked(isLiquidGlassAvailable).mockReturnValue(glass);
  jest.spyOn(AccessibilityInfo, 'isReduceTransparencyEnabled').mockResolvedValue(false);
  jest.mocked(useFonts).mockReturnValue([true, null]);
  jest.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: true, json: async () => [product] } as Response);

  render(<App />);
  await act(async () => { jest.advanceTimersByTime(2000); });
  const favorites = await screen.findByRole(floating ? 'tab' : 'button', { name: 'Favorites' });
  fireEvent.press(favorites);
  expect(await screen.findByText('No favorites yet')).toBeOnTheScreen();
});


test('renders a glass sheet and header without safe-area insets', () => {
  const onClose = jest.fn();
  expect(renderHook(useScreenHeaderHeight).result.current).toBe(56);
  render(
    <>
      <ScreenHeader title="Catalog" glass />
      <FloatingSheet title="Filters" glass onClose={onClose} />
    </>,
  );
  expect(screen.getByRole('header', { name: 'Catalog' })).toBeOnTheScreen();
  expect(screen.getByRole('header', { name: 'Filters' })).toBeOnTheScreen();
  fireEvent.press(screen.getByRole('button', { name: 'Close' }));
  expect(onClose).toHaveBeenCalledTimes(1);
});
