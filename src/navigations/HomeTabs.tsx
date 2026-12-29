import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Grid2X2, Heart } from 'lucide-react-native';
import { useLocalization } from '../localization';
import { FavoritesScreen } from '../screens/FavoritesScreen';
import { ProductsScreen } from '../screens/ProductsScreen';
import { useAppearance } from '../theme';
import { glassTabBarStyle, LiquidGlassTabBarBackground, useLiquidGlassTabBar } from './LiquidGlassTabBar';
import type { HomeTabParams, OpenProduct, RootStackParams } from './types';

const Tabs = createBottomTabNavigator<HomeTabParams>();

export function HomeTabs({ navigation }: NativeStackScreenProps<RootStackParams, 'Home'>) {
  const { colors } = useAppearance();
  const { copy } = useLocalization();
  const glass = useLiquidGlassTabBar();
  const openProduct: OpenProduct = product => navigation.navigate('ProductDetail', { product });

  return (
    <Tabs.Navigator screenOptions={({ route }) => ({
      tabBarStyle: glass ? glassTabBarStyle : undefined,
      tabBarBackground: glass ? LiquidGlassTabBarBackground : undefined,
      tabBarActiveTintColor: colors.accent,
      tabBarInactiveTintColor: colors.secondary,
      tabBarIcon: ({ color, size, focused }) => {
        const Icon = route.name === 'Products' ? Grid2X2 : Heart;
        return <Icon color={color} size={size} strokeWidth={focused ? 2.5 : 1.8} />;
      },
    })}>
      <Tabs.Screen name="Products" options={{ title: copy.products }}>
        {() => <ProductsScreen onOpen={openProduct} overlayTabBar={glass} />}
      </Tabs.Screen>
      <Tabs.Screen name="Favorites" options={{ title: copy.favorites }}>
        {() => <FavoritesScreen onOpen={openProduct} overlayTabBar={glass} />}
      </Tabs.Screen>
    </Tabs.Navigator>
  );
}
