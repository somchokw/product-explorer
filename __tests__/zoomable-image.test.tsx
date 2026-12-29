import { fireEvent, render, screen } from '@testing-library/react-native';
import { Image, Modal, Platform, ScrollView } from 'react-native';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';
import { ZoomableImage } from '../src/components/ZoomableImage';

jest.mock('expo-localization', () => ({ useLocales: () => [{ languageCode: 'en' }] }));
jest.mock('lucide-react-native', () => ({ Maximize2: () => null, X: () => null }));
jest.mock('react-native-safe-area-context', () => ({
  ...jest.requireActual('react-native-safe-area-context'),
  initialWindowMetrics: { insets: { top: 30 } },
}));

const closeLabel = 'Close image';

function openViewer() {
  fireEvent.press(screen.getByRole('button', { name: 'Open full-screen image of Daypack' }));
}

beforeEach(() => jest.replaceProperty(Platform, 'OS', 'ios'));
afterEach(() => jest.restoreAllMocks());

test('fits the image to the viewport and toggles double-tap zoom around the tap', () => {
  const scrollTo = jest.spyOn(ScrollView.prototype, 'scrollTo').mockImplementation(() => {});
  const zoomTo = jest.spyOn(ScrollView.prototype, 'scrollResponderZoomTo').mockImplementation(() => {});
  const now = jest.spyOn(Date, 'now').mockReturnValue(1000);
  render(
    <SafeAreaInsetsContext.Provider value={{ top: 48, bottom: 0, left: 0, right: 0 }}>
      <ZoomableImage title="Daypack" uri="https://example.com/daypack.png" style={{}} />
    </SafeAreaInsetsContext.Provider>,
  );
  openViewer();

  const modal = screen.UNSAFE_getByType(Modal);
  const scroll = screen.UNSAFE_getByType(ScrollView);
  const image = modal.findByType(Image);

  fireEvent(scroll, 'layout', { nativeEvent: { layout: { width: 300, height: 600 } } });
  fireEvent(image, 'load', { nativeEvent: { source: { width: 900, height: 0 } } });
  expect(image.props.style).toMatchObject({ width: 300, height: 600 });
  fireEvent(image, 'load', { nativeEvent: { source: { width: 0, height: 600 } } });
  expect(image.props.style).toMatchObject({ width: 300, height: 600 });
  fireEvent(image, 'load', { nativeEvent: { source: { width: 900, height: 600 } } });
  expect(image.props.style).toMatchObject({ width: 300, height: 200 });

  const tap = { nativeEvent: { locationX: 290, locationY: 10 } };
  fireEvent.press(image, tap);
  expect(zoomTo).not.toHaveBeenCalled();
  now.mockReturnValue(1150);
  fireEvent.press(image, tap);
  expect(zoomTo).toHaveBeenLastCalledWith({ x: 150, y: 0, width: 150, height: 300, animated: true });

  fireEvent.scroll(scroll, { nativeEvent: { zoomScale: 2 } });
  fireEvent(scroll, 'scrollEndDrag', { nativeEvent: { zoomScale: 2, velocity: { y: 3 } } });
  expect(scrollTo).not.toHaveBeenCalled();
  expect(screen.getByRole('button', { name: closeLabel })).toBeOnTheScreen();
  now.mockReturnValue(2000);
  fireEvent.press(image, tap);
  now.mockReturnValue(2200);
  fireEvent.press(image, tap);
  expect(zoomTo).toHaveBeenLastCalledWith({ x: 0, y: 0, width: 300, height: 600, animated: true });

  fireEvent(scroll, 'scrollEndDrag', { nativeEvent: { zoomScale: 1 } });
  expect(scrollTo).toHaveBeenCalledWith({ x: 0, y: 0, animated: true });
  fireEvent(scroll, 'scrollEndDrag', { nativeEvent: { zoomScale: 1, velocity: { y: -2 } } });
  expect(screen.queryByRole('button', { name: closeLabel })).not.toBeOnTheScreen();
});

test('closes the iOS viewer with the close button or a system dismiss request', () => {
  render(<ZoomableImage title="Daypack" uri="https://example.com/daypack.png" style={{}} />);
  openViewer();
  fireEvent.press(screen.getByRole('button', { name: closeLabel }));
  expect(screen.queryByRole('button', { name: closeLabel })).not.toBeOnTheScreen();
  openViewer();
  fireEvent(screen.UNSAFE_getByType(Modal), 'requestClose');
  expect(screen.queryByRole('button', { name: closeLabel })).not.toBeOnTheScreen();
});
