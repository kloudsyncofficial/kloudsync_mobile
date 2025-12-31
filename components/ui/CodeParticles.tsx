import { useEffect } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import { colors, typography } from '../../constants/theme';
import { useTheme } from '../../hooks/useTheme';

interface ParticleProps {
  char: string;
  delay: number;
  duration: number;
  startX: number;
  startY: number;
}

function Particle({ char, delay, duration, startX, startY }: ParticleProps) {
  const { isDark } = useTheme();
  const translateY = useSharedValue(startY);
  const opacity = useSharedValue(0);

  useEffect(() => {
    translateY.value = withDelay(
      delay,
      withRepeat(
        withTiming(startY - 200, {
          duration,
          easing: Easing.linear,
        }),
        -1,
        false
      )
    );

    opacity.value = withDelay(
      delay,
      withRepeat(
        withTiming(0.6, {
          duration: duration * 0.3,
          easing: Easing.inOut(Easing.ease),
        }),
        -1,
        true
      )
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.particle, animatedStyle, { left: startX }]}>
      <Text style={[
        styles.char,
        { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
      ]}>
        {char}
      </Text>
    </Animated.View>
  );
}

export function CodeParticles() {
  const chars = ['<', '>', '{', '}', '/', '*', '=', '(', ')', '[', ']', ';'];
  
  const particles = Array.from({ length: 15 }, (_, i) => ({
    char: chars[Math.floor(Math.random() * chars.length)],
    delay: i * 600,
    duration: 8000 + Math.random() * 4000,
    startX: Math.random() * 350,
    startY: 600,
  }));

  return (
    <View style={styles.container} pointerEvents="none">
      {particles.map((particle, index) => (
        <Particle key={index} {...particle} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  particle: {
    position: 'absolute',
  },
  char: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    fontFamily: 'monospace',
  },
});
