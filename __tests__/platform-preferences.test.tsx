import { act, render, renderHook, screen } from '@testing-library/react-native';
import { isGlassEffectAPIAvailable, isLiquidGlassAvailable } from 'expo-glass-effect';
import { AccessibilityInfo, Animated, Platform } from 'react-native';
import { useLiquidGlassTabBar } from '../src/navigations/LiquidGlassTabBar';
import { SplashScreen } from '../src/screens/SplashScreen';

jest.mock('expo-glass-effect', () => ({
  isGlassEffectAPIAvailable: jest.fn(),
  isLiquidGlassAvailable: jest.fn(),
}));
jest.mock('expo-localization', () => ({ useLocales: () => [] }));
jest.mock('lucide-react-native', () => ({ Grid2X2: () => null }));

function observeSplashAnimation(start: jest.Mock, stop: jest.Mock) {
  const timing = Animated.timing;
  jest.spyOn(Animated, 'timing').mockImplementation((value, config) => {
    if (config.duration === 550) return { start, stop, reset: jest.fn() };
    return timing(value, config);
  });
}

beforeEach(() => jest.replaceProperty(Platform, 'OS', 'ios'));
afterEach(() => jest.restoreAllMocks());

test.each([
  [false, true],
  [true, false],
])('disables glass when platform capabilities are %s and %s', (api, glass) => {
  jest.mocked(isGlassEffectAPIAvailable).mockReturnValue(api);
  jest.mocked(isLiquidGlassAvailable).mockReturnValue(glass);
  const preference = jest.spyOn(AccessibilityInfo, 'isReduceTransparencyEnabled');

  expect(renderHook(useLiquidGlassTabBar).result.current).toBe(false);
  expect(preference).not.toHaveBeenCalled();
});

test('responds to transparency changes and removes the subscription on unmount', async () => {
  jest.mocked(isGlassEffectAPIAvailable).mockReturnValue(true);
  jest.mocked(isLiquidGlassAvailable).mockReturnValue(true);
  jest.spyOn(AccessibilityInfo, 'isReduceTransparencyEnabled').mockRejectedValue(new Error('Unavailable'));
  const subscribe = jest.spyOn(AccessibilityInfo, 'addEventListener');

  const { result, unmount } = renderHook(useLiquidGlassTabBar);
  await act(async () => {});
  expect(result.current).toBe(false);
  expect(subscribe).toHaveBeenCalledWith('reduceTransparencyChanged', expect.any(Function));
  const remove = jest.spyOn(subscribe.mock.results[0].value, 'remove');
  const onChange = subscribe.mock.calls[0][1] as unknown as (reduceTransparency: boolean) => void;
  act(() => onChange(false));
  expect(result.current).toBe(true);
  act(() => onChange(true));
  expect(result.current).toBe(false);
  unmount();
  expect(remove).toHaveBeenCalledTimes(1);
});

test('ignores the initial transparency preference if it resolves after unmount', async () => {
  jest.mocked(isGlassEffectAPIAvailable).mockReturnValue(true);
  jest.mocked(isLiquidGlassAvailable).mockReturnValue(true);
  let resolvePreference!: (value: boolean) => void;
  const preference = new Promise<boolean>(resolve => { resolvePreference = resolve; });
  jest.spyOn(AccessibilityInfo, 'isReduceTransparencyEnabled').mockReturnValue(preference);

  const { result, unmount } = renderHook(useLiquidGlassTabBar);
  unmount();
  await act(async () => resolvePreference(false));
  expect(result.current).toBe(false);
});

test.each([false, true, undefined])('keeps the splash visible with reduced motion preference %s', async preference => {
  const motion = jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled');
  if (preference === undefined) motion.mockRejectedValue(new Error('Unavailable'));
  else motion.mockResolvedValue(preference);
  const start = jest.fn();
  const stop = jest.fn();
  observeSplashAnimation(start, stop);

  const splash = render(<SplashScreen />);
  await act(async () => {});
  expect(screen.getByLabelText('Starting Product Explorer…')).toBeOnTheScreen();
  expect(start).toHaveBeenCalledTimes(preference === false ? 1 : 0);
  splash.unmount();
  expect(stop).toHaveBeenCalledTimes(1);
});

test('ignores a motion preference delivered after the splash unmounts', async () => {
  let resolvePreference!: (value: boolean) => void;
  const preference = new Promise<boolean>(resolve => { resolvePreference = resolve; });
  jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockReturnValue(preference);
  const start = jest.fn();
  observeSplashAnimation(start, jest.fn());

  render(<SplashScreen />).unmount();
  await act(async () => resolvePreference(false));
  expect(start).not.toHaveBeenCalled();
});
