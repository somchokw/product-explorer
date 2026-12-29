import { useEffect, useState } from 'react';
import { AccessibilityInfo, ActivityIndicator, Animated, Easing, Image, StatusBar, View } from 'react-native';
import { useLocalization } from '../../localization';
import { useAppearance } from '../../theme';
import { styles } from './styles';

const splashArtwork = {
  light: require('../../../assets/splash/light-artwork.png'),
  dark: require('../../../assets/splash/dark-artwork.png'),
};

export function SplashScreen() {
  const { colors, dark } = useAppearance();
  const { copy } = useLocalization();
  const [entrance] = useState(() => new Animated.Value(1));

  useEffect(() => {
    let mounted = true;
    const animation = Animated.timing(entrance, {
      toValue: 1,
      duration: 550,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
      isInteraction: false,
    });

    AccessibilityInfo.isReduceMotionEnabled().then(reduceMotion => {
      if (!mounted || reduceMotion) return;

      entrance.setValue(0);
      animation.start();
    }).catch(() => {
      // Keep the splash visible if the platform cannot report the preference.
    });

    return () => {
      mounted = false;
      animation.stop();
    };
  }, [entrance]);

  const entranceStyle = {
    opacity: entrance.interpolate({ inputRange: [0, 1], outputRange: [0.3, 1] }),
    transform: [
      { translateY: entrance.interpolate({ inputRange: [0, 1], outputRange: [12, 0] }) },
    ],
  };

  return (
    <View style={[styles.screen, { backgroundColor: colors.canvas }]}>
      <StatusBar barStyle={dark ? 'light-content' : 'dark-content'} />
      <Animated.View pointerEvents="none" style={[styles.artwork, entranceStyle]}>
        <Image
          source={dark ? splashArtwork.dark : splashArtwork.light}
          style={styles.image}
          resizeMode="contain"
          fadeDuration={0}
        />
      </Animated.View>
      <ActivityIndicator
        accessibilityLabel={copy.startingApp}
        accessibilityRole="progressbar"
        color={colors.accent}
        style={styles.progress}
      />
    </View>
  );
}
