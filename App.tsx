import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator, type NativeStackScreenProps } from '@react-navigation/native-stack';
import { ActivityIndicator, StatusBar, View } from 'react-native';
import { Grid2X2, Heart } from 'lucide-react-native';
import { useFonts } from 'expo-font';
import { NotoSansThai_400Regular } from '@expo-google-fonts/noto-sans-thai/400Regular';
import { NotoSansThai_600SemiBold } from '@expo-google-fonts/noto-sans-thai/600SemiBold';
import { NotoSansThai_700Bold } from '@expo-google-fonts/noto-sans-thai/700Bold';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';
import { fontFamilies } from './src/components/AppText';
import { FavoritesProvider } from './src/contexts/FavoritesContext';
import { useLocalization } from './src/localization';
import type { HomeTabParams, OpenProduct, RootStackParams } from './src/navigations/types';
import { FavoritesScreen } from './src/screens/FavoritesScreen';
import { ProductDetailScreen } from './src/screens/ProductDetailScreen';
import { ProductsScreen } from './src/screens/ProductsScreen';
import { useAppearance } from './src/theme';

const Stack = createNativeStackNavigator<RootStackParams>();
const Tabs = createBottomTabNavigator<HomeTabParams>();

function HomeTabs({ navigation }: NativeStackScreenProps<RootStackParams, 'Home'>) {
  const { colors } = useAppearance();
  const { copy } = useLocalization();
  const openProduct: OpenProduct = product => navigation.navigate('ProductDetail', { product });

  return (
    <Tabs.Navigator screenOptions={({ route }) => ({
      tabBarActiveTintColor: colors.accent,
      tabBarInactiveTintColor: colors.secondary,
      tabBarIcon: ({ color, size, focused }) => {
        const Icon = route.name === 'Products' ? Grid2X2 : Heart;
        return <Icon color={color} size={size} strokeWidth={focused ? 2.5 : 1.8} />;
      },
    })}>
      <Tabs.Screen name="Products" options={{ title: copy.products }}>
        {() => <ProductsScreen onOpen={openProduct} />}
      </Tabs.Screen>
      <Tabs.Screen name="Favorites" options={{ title: copy.favorites }}>
        {() => <FavoritesScreen onOpen={openProduct} />}
      </Tabs.Screen>
    </Tabs.Navigator>
  );
}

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
