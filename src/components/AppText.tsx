import { Text, type TextProps } from 'react-native';

export const fontFamilies = {
  regular: 'NotoSansThai_400Regular',
  semibold: 'NotoSansThai_600SemiBold',
  bold: 'NotoSansThai_700Bold',
};

type Props = TextProps & { weight?: keyof typeof fontFamilies };

export function AppText({ style, weight = 'regular', ...props }: Props) {
  return <Text {...props} style={[{ fontFamily: fontFamilies[weight] }, style]} />;
}
