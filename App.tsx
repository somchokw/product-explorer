import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'react-native';
import { useFonts } from 'expo-font';
import { NotoSansThai_400Regular } from '@expo-google-fonts/noto-sans-thai/400Regular';
import { NotoSansThai_600SemiBold } from '@expo-google-fonts/noto-sans-thai/600SemiBold';
import { NotoSansThai_700Bold } from '@expo-google-fonts/noto-sans-thai/700Bold';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { fontFamilies } from './src/components/AppText';
import { ScreenHeader } from './src/components/common/ScreenHeader';
import { FavoritesProvider } from './src/contexts/FavoritesContext';
import { useLocalization } from './src/localization';
import { HomeTabs } from './src/navigations/HomeTabs';
import { useLiquidGlassTabBar } from './src/navigations/LiquidGlassTabBar';
import type { RootStackParams } from './src/navigations/types';
import { ProductDetailScreen } from './src/screens/ProductDetailScreen';
import { SplashScreen } from './src/screens/SplashScreen';
import { useAppearance } from './src/theme';

const MINIMUM_SPLASH_DURATION_MS = 2000;

const Stack = createNativeStackNavigator<RootStackParams>();

export default function App() {
  const [minimumSplashTimeElapsed, setMinimumSplashTimeElapsed] = useState(false);
  const [queryClient] = useState(() => new QueryClient());
  const { colors, dark } = useAppearance();
  const glass = useLiquidGlassTabBar();
  const { copy } = useLocalization();
  const [fontsLoaded, fontError] = useFonts({
    NotoSansThai_400Regular,
    NotoSansThai_600SemiBold,
    NotoSansThai_700Bold,
  });
  useEffect(() => {
    const timeout = setTimeout(() => setMinimumSplashTimeElapsed(true), MINIMUM_SPLASH_DURATION_MS);
    return () => clearTimeout(timeout);
  }, []);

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

  if (!minimumSplashTimeElapsed || (!fontsLoaded && !fontError)) {
    return <SplashScreen />;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <FavoritesProvider>
        <StatusBar barStyle={dark ? 'light-content' : 'dark-content'} />
        <NavigationContainer theme={theme}>
          <Stack.Navigator>
            <Stack.Screen name="Home" options={{ headerShown: false }}>
              {props => <HomeTabs {...props} glass={glass} />}
            </Stack.Screen>
            <Stack.Screen
              name="ProductDetail"
              component={ProductDetailScreen}
              options={({ navigation }) => ({
                animation: 'none',
                title: copy.detail,
                header: () => (
                  <ScreenHeader title={copy.detail} glass={glass} onBack={() => navigation.goBack()} />
                ),
              })}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </FavoritesProvider>
    </QueryClientProvider>
  );
}
