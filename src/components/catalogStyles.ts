import { StyleSheet } from 'react-native';
import { space } from '../theme';

export const catalogStyles = StyleSheet.create({
  list: { padding: space.lg, gap: space.md, flexGrow: 1 },
  empty: { flexGrow: 1, justifyContent: 'center' },
});
