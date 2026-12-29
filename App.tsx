import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator, type NativeStackScreenProps } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import { FavoritesProvider } from './src/contexts/FavoritesContext';
import { copy } from './src/copy';
import type { HomeTabParams, OpenProduct, RootStackParams } from './src/navigations/types';
import { FavoritesScreen } from './src/screens/FavoritesScreen';
import { ProductDetailScreen } from './src/screens/ProductDetailScreen';
import { ProductsScreen } from './src/screens/ProductsScreen';
import { colors } from './src/theme';

const Stack = createNativeStackNavigator<RootStackParams>();
const Tabs = createBottomTabNavigator<HomeTabParams>();

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.accent,
    background: colors.canvas,
    card: colors.surface,
    text: colors.ink,
    border: colors.border,
  },
};

function HomeTabs({ navigation }: NativeStackScreenProps<RootStackParams, 'Home'>) {
  const openProduct: OpenProduct = product => navigation.navigate('ProductDetail', { product });

  return (
    <Tabs.Navigator screenOptions={({ route }) => ({
      tabBarActiveTintColor: colors.accent,
      tabBarInactiveTintColor: colors.secondary,
      tabBarIcon: ({ color, size }) => (
        <Text style={{ color, fontSize: size }}>{route.name === 'Products' ? '▦' : '♥'}</Text>
      ),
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
  return (
    <FavoritesProvider>
      <NavigationContainer theme={theme}>
        <Stack.Navigator>
          <Stack.Screen name="Home" component={HomeTabs} options={{ headerShown: false }} />
          <Stack.Screen
            name="ProductDetail"
            component={ProductDetailScreen}
            options={{ title: copy.detail, headerBackButtonDisplayMode: 'minimal' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </FavoritesProvider>
  );
}
