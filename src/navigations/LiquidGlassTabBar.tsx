import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Platform, Pressable, StyleSheet, View } from 'react-native';
import { GlassView, isGlassEffectAPIAvailable, isLiquidGlassAvailable } from 'expo-glass-effect';
import { AppText } from '../components/AppText';
import { useAppearance } from '../theme';

export function useLiquidGlassTabBar() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (Platform.OS !== 'ios' || !isGlassEffectAPIAvailable() || !isLiquidGlassAvailable()) return;

    let current = true;
    const onChange = (reduceTransparency: boolean) => {
      if (current) setEnabled(!reduceTransparency);
    };
    const subscription = AccessibilityInfo.addEventListener('reduceTransparencyChanged', onChange);
    void AccessibilityInfo.isReduceTransparencyEnabled().then(onChange, () => onChange(true));

    return () => {
      current = false;
      subscription.remove();
    };
  }, []);

  return enabled;
}

export const GLASS_TAB_HEIGHT = 60;
export const GLASS_TAB_BOTTOM_GAP = 6;

export function FloatingGlassTabBar({ state, descriptors, navigation, insets }: BottomTabBarProps) {
  const { colors } = useAppearance();
  const [width, setWidth] = useState(0);
  const selection = useRef(new Animated.Value(state.index)).current;
  const reduceMotion = useRef(false);
  const itemWidth = width / state.routes.length;

  useEffect(() => {
    let active = true;
    const update = (enabled: boolean) => {
      if (active) reduceMotion.current = enabled;
    };
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', update);
    void AccessibilityInfo.isReduceMotionEnabled().then(update, () => update(true));
    return () => {
      active = false;
      subscription.remove();
    };
  }, []);

  useEffect(() => {
    if (reduceMotion.current) {
      selection.setValue(state.index);
      return;
    }

    const animation = Animated.spring(selection, {
      toValue: state.index,
      damping: 23,
      stiffness: 260,
      mass: 0.9,
      useNativeDriver: true,
    });
    animation.start();
    return () => animation.stop();
  }, [selection, state.index]);

  return (
    <View
      accessibilityRole="tablist"
      onLayout={event => setWidth(event.nativeEvent.layout.width)}
      style={[styles.bar, {
        bottom: insets.bottom + GLASS_TAB_BOTTOM_GAP,
        left: insets.left + 20,
        right: insets.right + 20,
      }]}
    >
      <GlassView pointerEvents="none" glassEffectStyle="regular" style={styles.glass} />
      <Animated.View
        pointerEvents="none"
        style={[styles.selection, {
          width: Math.max(0, itemWidth - 12),
          backgroundColor: colors.ink,
          transform: [{ translateX: Animated.multiply(selection, itemWidth) }],
        }]}
      />
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const focused = index === state.index;
        const color = focused ? colors.accent : colors.secondary;

        return (
          <Pressable
            key={route.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: focused }}
            accessibilityLabel={options.tabBarAccessibilityLabel ?? options.title}
            onPress={() => {
              const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
              if (!focused && !event.defaultPrevented) navigation.navigate(route.name, route.params);
            }}
            onLongPress={() => navigation.emit({ type: 'tabLongPress', target: route.key })}
            style={styles.tab}
          >
            {options.tabBarIcon?.({ color, size: 22, focused })}
            <AppText numberOfLines={1} weight="semibold" style={[styles.label, { color }]}>
              {options.title ?? route.name}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { position: 'absolute', height: GLASS_TAB_HEIGHT, flexDirection: 'row' },
  glass: { ...StyleSheet.absoluteFill, borderRadius: GLASS_TAB_HEIGHT / 2 },
  selection: { position: 'absolute', left: 6, top: 6, bottom: 6, borderRadius: 24, opacity: 0.12 },
  tab: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 2 },
  label: { fontSize: 11 },
});
