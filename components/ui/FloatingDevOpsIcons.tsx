import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/theme';

interface FloatingIconProps {
  name: keyof typeof Ionicons.glyphMap;
  size: number;
  delay: number;
  duration: number;
  startX: number;
  startY: number;
  endY: number;
  color: string;
}

function FloatingIcon({ name, size, delay, duration, startX, startY, endY, color }: FloatingIconProps) {
  const translateY = useSharedValue(startY);
  const opacity = useSharedValue(0);
  const rotate = useSharedValue(0);

  useEffect(() => {
    translateY.value = withDelay(
      delay,
      withRepeat(
        withTiming(endY, {
          duration,
          easing: Easing.inOut(Easing.ease),
        }),
        -1,
        true
      )
    );

    opacity.value = withDelay(
      delay,
      withRepeat(
        withTiming(0.4, {
          duration: duration * 0.3,
        }),
        -1,
        true
      )
    );

    rotate.value = withDelay(
      delay,
      withRepeat(
        withTiming(360, {
          duration: duration * 2,
          easing: Easing.linear,
        }),
        -1,
        false
      )
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY.value },
      { rotate: `${rotate.value}deg` },
    ],
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.icon, animatedStyle, { left: startX }]}>
      <Ionicons name={name} size={size} color={color} />
    </Animated.View>
  );
}

export function FloatingDevOpsIcons() {
  const icons: Array<{
    name: keyof typeof Ionicons.glyphMap;
    color: string;
  }> = [
    { name: 'cloud', color: colors.neonCyan },
    { name: 'server', color: colors.primary },
    { name: 'git-branch', color: colors.neonGreen },
    { name: 'cube', color: colors.neonPurple },
    { name: 'analytics', color: colors.accent },
    { name: 'settings', color: colors.primary },
    { name: 'code-slash', color: colors.neonCyan },
    { name: 'terminal', color: colors.neonGreen },
  ];

  const floatingIcons = icons.map((icon, i) => ({
    ...icon,
    size: 24 + Math.random() * 20,
    delay: i * 800,
    duration: 6000 + Math.random() * 4000,
    startX: Math.random() * 350,
    startY: Math.random() * 400 + 200,
    endY: -100,
  }));

  return (
    <View style={styles.container} pointerEvents="none">
      {floatingIcons.map((icon, index) => (
        <FloatingIcon key={index} {...icon} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  icon: {
    position: 'absolute',
  },
});
