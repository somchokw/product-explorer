import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    overflow: 'hidden',
  },
  artwork: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: '7%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: 176,
    height: 176,
  },
  progress: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: '25%',
  },
});
