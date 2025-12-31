import { ReactNode } from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import Animated, {
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import { useTheme } from '../../hooks/useTheme';
import { borderRadius, spacing, shadows } from '../../constants/theme';

interface Props {
  children: ReactNode;
  intensity?: number;
  style?: ViewStyle;
  onPress?: () => void;
}

export function GlassmorphicCard({ children, intensity = 20, style, onPress }: Props) {
  const { isDark } = useTheme();

  return (
    <Animated.View style={[styles.container, style]}>
      <BlurView
        intensity={intensity}
        tint={isDark ? 'dark' : 'light'}
        style={[
          styles.blur,
          {
            backgroundColor: isDark 
              ? 'rgba(255, 255, 255, 0.08)' 
              : 'rgba(255, 255, 255, 0.6)',
            borderColor: isDark 
              ? 'rgba(255, 255, 255, 0.15)' 
              : 'rgba(255, 255, 255, 0.3)',
          }
        ]}
      >
        {children}
      </BlurView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    ...shadows.md,
  },
  blur: {
    padding: spacing.lg,
    borderWidth: 1,
    borderRadius: borderRadius.lg,
  },
});
