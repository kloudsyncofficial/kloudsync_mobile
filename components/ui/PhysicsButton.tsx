import { ReactNode } from 'react';
import { StyleSheet, Text, ViewStyle, TextStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, borderRadius, spacing, typography, shadows } from '../../constants/theme';

interface Props {
  children: ReactNode;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'neon';
  style?: ViewStyle;
  textStyle?: TextStyle;
}

const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);

export function PhysicsButton({ 
  children, 
  onPress, 
  variant = 'primary',
  style,
  textStyle 
}: Props) {
  const scale = useSharedValue(1);
  const glowOpacity = useSharedValue(0);

  const gradientColors = {
    primary: colors.gradient.purple,
    secondary: colors.gradient.blue,
    neon: [colors.neonCyan, colors.neonGreen],
  };

  const tap = Gesture.Tap()
    .onBegin(() => {
      scale.value = withSpring(0.95, { damping: 15, stiffness: 400 });
      glowOpacity.value = withTiming(1, { duration: 100 });
    })
    .onFinalize(() => {
      scale.value = withSpring(1, { damping: 15, stiffness: 300 });
      glowOpacity.value = withSequence(
        withTiming(1, { duration: 100 }),
        withTiming(0, { duration: 300 })
      );
      if (onPress) onPress();
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value,
  }));

  return (
    <GestureDetector gesture={tap}>
      <Animated.View style={[styles.container, style, animatedStyle]}>
        {/* Glow Effect */}
        <Animated.View style={[styles.glow, glowStyle]} />
        
        {/* Button Content */}
        <AnimatedLinearGradient
          colors={gradientColors[variant]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradient}
        >
          {typeof children === 'string' ? (
            <Text style={[styles.text, textStyle]}>{children}</Text>
          ) : (
            children
          )}
        </AnimatedLinearGradient>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
  },
  glow: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: borderRadius.md,
    ...shadows.glow,
  },
  gradient: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: '#FFFFFF',
  },
});
