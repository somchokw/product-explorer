import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeBottomTabNavigator } from '@react-navigation/bottom-tabs/unstable';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { isRunningInExpoGo } from 'expo';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Platform } from 'react-native';
import { Grid2X2, Heart } from 'lucide-react-native';
import { ScreenHeader, useScreenHeaderHeight } from '../components/common/ScreenHeader';
import { useLocalization } from '../localization';
import { FavoritesScreen } from '../screens/FavoritesScreen';
import { ProductsScreen } from '../screens/ProductsScreen';
import { useAppearance } from '../theme';
import { FloatingGlassTabBar, GLASS_TAB_BOTTOM_GAP, GLASS_TAB_HEIGHT } from './LiquidGlassTabBar';
import type { HomeTabParams, OpenProduct, RootStackParams } from './types';

const Tabs = createBottomTabNavigator<HomeTabParams>();
const NativeTabs = createNativeBottomTabNavigator<HomeTabParams>();

type Props = NativeStackScreenProps<RootStackParams, 'Home'> & { glass: boolean };

export function HomeTabs({ navigation, glass }: Props) {
  const { colors } = useAppearance();
  const headerHeight = useScreenHeaderHeight();
  const { copy } = useLocalization();
  const titles = { Products: copy.products, Favorites: copy.favorites };
  const openProduct: OpenProduct = product => navigation.navigate('ProductDetail', { product });

  const { bottom } = useSafeAreaInsets();
  const supportsNativeGlass = Platform.OS === 'ios' && Number.parseInt(String(Platform.Version), 10) >= 26;
  const floatingTabBar = supportsNativeGlass && glass && isRunningInExpoGo();
  const bottomInset = floatingTabBar ? GLASS_TAB_HEIGHT + GLASS_TAB_BOTTOM_GAP + bottom : undefined;

  if (supportsNativeGlass && !isRunningInExpoGo()) {
    return (
      <NativeTabs.Navigator screenOptions={({ route }) => ({
        header: () => <ScreenHeader title={titles[route.name]} glass={glass} />,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.secondary,
        tabBarMinimizeBehavior: 'none',
        overrideScrollViewContentInsetAdjustmentBehavior: false,
      })}>
        <NativeTabs.Screen name="Products" options={{
          title: titles.Products,
          tabBarIcon: { type: 'sfSymbol', name: 'square.grid.2x2' },
        }}>
          {() => <ProductsScreen onOpen={openProduct} nativeTabBar glassSheet={glass} />}
        </NativeTabs.Screen>
        <NativeTabs.Screen name="Favorites" options={{
          title: titles.Favorites,
          tabBarIcon: { type: 'sfSymbol', name: 'heart' },
        }}>
          {() => <FavoritesScreen onOpen={openProduct} nativeTabBar />}
        </NativeTabs.Screen>
      </NativeTabs.Navigator>
    );
  }

  return (
    <Tabs.Navigator tabBar={floatingTabBar ? props => <FloatingGlassTabBar {...props} /> : undefined} screenOptions={({ route }) => ({
      header: () => <ScreenHeader title={titles[route.name]} glass={glass} />,
      headerStyle: { height: headerHeight },
      tabBarStyle: floatingTabBar ? { position: 'absolute' } : undefined,
      tabBarActiveTintColor: colors.accent,
      tabBarInactiveTintColor: colors.secondary,
      tabBarIcon: ({ color, size, focused }) => {
        const Icon = route.name === 'Products' ? Grid2X2 : Heart;
        return <Icon color={color} size={size} strokeWidth={focused ? 2.5 : 1.8} />;
      },
    })}>
      <Tabs.Screen name="Products" options={{ title: titles.Products }}>
        {() => <ProductsScreen onOpen={openProduct} bottomInset={bottomInset} glassSheet={glass} />}
      </Tabs.Screen>
      <Tabs.Screen name="Favorites" options={{ title: titles.Favorites }}>
        {() => <FavoritesScreen onOpen={openProduct} bottomInset={bottomInset} />}
      </Tabs.Screen>
    </Tabs.Navigator>
  );
}
