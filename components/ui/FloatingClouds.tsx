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

interface CloudProps {
  delay: number;
  duration: number;
  size: number;
  opacity: number;
  startX: number;
  startY: number;
}

function Cloud({ delay, duration, size, opacity, startX, startY }: CloudProps) {
  const translateX = useSharedValue(startX);
  const translateY = useSharedValue(startY);
  const scale = useSharedValue(1);

  useEffect(() => {
    translateX.value = withDelay(
      delay,
      withRepeat(
        withTiming(startX + 100, {
          duration,
          easing: Easing.inOut(Easing.ease),
        }),
        -1,
        true
      )
    );

    translateY.value = withDelay(
      delay,
      withRepeat(
        withTiming(startY + 20, {
          duration: duration * 0.8,
          easing: Easing.inOut(Easing.ease),
        }),
        -1,
        true
      )
    );

    scale.value = withDelay(
      delay,
      withRepeat(
        withTiming(1.2, {
          duration: duration * 0.6,
          easing: Easing.inOut(Easing.ease),
        }),
        -1,
        true
      )
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
    opacity,
  }));

  return (
    <Animated.View style={[styles.cloud, animatedStyle]}>
      <Ionicons name="cloud" size={size} color={colors.primary} />
    </Animated.View>
  );
}

export function FloatingClouds() {
  const clouds = [
    { delay: 0, duration: 8000, size: 40, opacity: 0.15, startX: -50, startY: 50 },
    { delay: 1000, duration: 10000, size: 60, opacity: 0.1, startX: 100, startY: 150 },
    { delay: 2000, duration: 12000, size: 50, opacity: 0.12, startX: 200, startY: 80 },
    { delay: 1500, duration: 9000, size: 35, opacity: 0.08, startX: 50, startY: 200 },
  ];

  return (
    <View style={styles.container} pointerEvents="none">
      {clouds.map((cloud, index) => (
        <Cloud key={index} {...cloud} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  cloud: {
    position: 'absolute',
  },
});
