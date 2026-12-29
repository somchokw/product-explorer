import { registerRootComponent } from 'expo';
import App from '../App';
import '../index';

jest.mock('expo', () => ({ registerRootComponent: jest.fn() }));
jest.mock('../App', () => ({ __esModule: true, default: () => null }));

test('registers the app as the Expo root component', () => {
  expect(registerRootComponent).toHaveBeenCalledTimes(1);
  expect(registerRootComponent).toHaveBeenCalledWith(App);
});
