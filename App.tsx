import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator, StatusBar, View } from 'react-native';
import { useFonts } from 'expo-font';
import { NotoSansThai_400Regular } from '@expo-google-fonts/noto-sans-thai/400Regular';
import { NotoSansThai_600SemiBold } from '@expo-google-fonts/noto-sans-thai/600SemiBold';
import { NotoSansThai_700Bold } from '@expo-google-fonts/noto-sans-thai/700Bold';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';
import { fontFamilies } from './src/components/AppText';
import { FavoritesProvider } from './src/contexts/FavoritesContext';
import { useLocalization } from './src/localization';
import { HomeTabs } from './src/navigations/HomeTabs';
import type { RootStackParams } from './src/navigations/types';
import { ProductDetailScreen } from './src/screens/ProductDetailScreen';
import { useAppearance } from './src/theme';

const Stack = createNativeStackNavigator<RootStackParams>();

export default function App() {
  const [queryClient] = useState(() => new QueryClient());
  const { colors, dark } = useAppearance();
  const { copy } = useLocalization();
  const [fontsLoaded, fontError] = useFonts({
    NotoSansThai_400Regular,
    NotoSansThai_600SemiBold,
    NotoSansThai_700Bold,
  });
  const baseTheme = dark ? DarkTheme : DefaultTheme;
  const theme = {
    ...baseTheme,
    fonts: fontError ? baseTheme.fonts : {
      regular: { fontFamily: fontFamilies.regular, fontWeight: 'normal' as const },
      medium: { fontFamily: fontFamilies.semibold, fontWeight: 'normal' as const },
      bold: { fontFamily: fontFamilies.bold, fontWeight: 'normal' as const },
      heavy: { fontFamily: fontFamilies.bold, fontWeight: 'normal' as const },
    },
    colors: {
      ...baseTheme.colors,
      primary: colors.accent,
      background: colors.canvas,
      card: colors.surface,
      text: colors.ink,
      border: colors.border,
    },
  };

  if (!fontsLoaded && !fontError) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', backgroundColor: colors.canvas }}>
        <ActivityIndicator accessibilityLabel={copy.loading} color={colors.accent} />
      </View>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <FavoritesProvider>
        <StatusBar barStyle={dark ? 'light-content' : 'dark-content'} />
        <NavigationContainer theme={theme}>
          <Stack.Navigator>
            <Stack.Screen name="Home" component={HomeTabs} options={{ headerShown: false }} />
            <Stack.Screen
              name="ProductDetail"
              component={ProductDetailScreen}
              options={{ title: copy.detail, headerBackButtonDisplayMode: 'minimal', headerBackTitle: copy.products }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </FavoritesProvider>
    </QueryClientProvider>
  );
}
