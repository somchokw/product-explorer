import { useEffect, useState } from 'react';
import { AccessibilityInfo, Platform, StyleSheet } from 'react-native';
import { GlassView, isGlassEffectAPIAvailable, isLiquidGlassAvailable } from 'expo-glass-effect';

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

export function LiquidGlassTabBarBackground() {
  return <GlassView glassEffectStyle="regular" style={StyleSheet.absoluteFill} />;
}

export const glassTabBarStyle = StyleSheet.create({
  bar: { position: 'absolute', borderTopWidth: 0, elevation: 0 },
}).bar;
