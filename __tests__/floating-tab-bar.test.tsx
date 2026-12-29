import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { AccessibilityInfo, Animated, View } from 'react-native';
import { FloatingGlassTabBar } from '../src/navigations/LiquidGlassTabBar';

jest.mock('expo-glass-effect', () => ({ GlassView: () => null }));

function tabProps() {
  const routes = [{ key: 'products', name: 'Products' }, { key: 'favorites', name: 'Favorites' }];
  const emit = jest.fn((): { defaultPrevented: boolean } => ({ defaultPrevented: false }));
  const navigate = jest.fn();
  const navigation = { emit, navigate } as unknown as BottomTabBarProps['navigation']
    & BottomTabBarProps['descriptors'][string]['navigation'];
  const props: BottomTabBarProps = {
    state: { stale: false, type: 'tab', key: 'home', index: 0, routeNames: ['Products', 'Favorites'], routes, history: [], preloadedRouteKeys: [] },
    descriptors: {
      products: { route: routes[0], navigation, render: () => <View />, options: { title: 'Catalog', tabBarAccessibilityLabel: 'Browse products', tabBarIcon: jest.fn(() => null) } },
      favorites: { route: routes[1], navigation, render: () => <View />, options: {} },
    },
    navigation,
    insets: { top: 0, left: 4, right: 8, bottom: 12 },
  };
  return { props, emit, navigate };
}

afterEach(() => jest.restoreAllMocks());

test('lays out the glass bar, announces selection and honors prevented tab presses', async () => {
  const start = jest.fn();
  const stop = jest.fn();
  const multiply = jest.spyOn(Animated, 'multiply');
  jest.spyOn(Animated, 'spring').mockReturnValue({ start, stop, reset: jest.fn() });
  jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockRejectedValue(new Error('Unavailable'));
  const { props, emit, navigate } = tabProps();
  const bar = render(<FloatingGlassTabBar {...props} />);
  await act(async () => {});
  expect(start).toHaveBeenCalledTimes(1);

  const favorites = screen.getByRole('tab', { name: 'Favorites' });
  const products = screen.getByRole('tab', { name: 'Browse products', selected: true });
  fireEvent(products, 'layout', { nativeEvent: { layout: { width: 240 } } });
  expect(multiply).toHaveBeenLastCalledWith(expect.any(Animated.Value), 120);
  fireEvent.press(products);
  expect(navigate).not.toHaveBeenCalled();

  emit.mockReturnValueOnce({ defaultPrevented: true });
  fireEvent.press(favorites);
  expect(navigate).not.toHaveBeenCalled();
  fireEvent.press(favorites);
  expect(navigate).toHaveBeenCalledWith('Favorites', undefined);
  fireEvent(favorites, 'longPress');
  expect(emit).toHaveBeenLastCalledWith({ type: 'tabLongPress', target: 'favorites' });

  bar.rerender(<FloatingGlassTabBar {...props} state={{ ...props.state, index: 1 }} />);
  expect(screen.getByRole('tab', { name: 'Favorites', selected: true })).toBeOnTheScreen();
  expect(start).toHaveBeenCalledTimes(1);
  expect(stop).toHaveBeenCalledTimes(1);
});

test('removes the motion listener and ignores a preference resolved after unmount', async () => {
  let resolveMotion!: (enabled: boolean) => void;
  jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockReturnValue(new Promise(resolve => { resolveMotion = resolve; }));
  const subscribe = jest.spyOn(AccessibilityInfo, 'addEventListener');
  const bar = render(<FloatingGlassTabBar {...tabProps().props} />);
  const remove = jest.spyOn(subscribe.mock.results[0].value, 'remove');
  bar.unmount();
  await act(async () => resolveMotion(true));
  expect(remove).toHaveBeenCalledTimes(1);
});
