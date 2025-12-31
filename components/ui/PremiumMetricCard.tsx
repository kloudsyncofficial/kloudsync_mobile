import { useEffect } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  interpolate,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { DynamicCounter } from './DynamicCounter';
import { GlassmorphicCard } from './GlassmorphicCard';
import { useTheme } from '../../hooks/useTheme';
import { colors, spacing, borderRadius, typography } from '../../constants/theme';

interface Props {
  value: string;
  label: string;
  icon?: keyof typeof Ionicons.glyphMap;
  delay?: number;
}

export function PremiumMetricCard({ value, label, icon, delay = 0 }: Props) {
  const { isDark } = useTheme();
  const slideY = useSharedValue(50);
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.8);

  useEffect(() => {
    slideY.value = withDelay(delay, withSpring(0, { damping: 15, stiffness: 150 }));
    opacity.value = withDelay(delay, withSpring(1));
    scale.value = withDelay(delay, withSpring(1, { damping: 12, stiffness: 100 }));
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: slideY.value },
      { scale: scale.value },
    ],
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <GlassmorphicCard intensity={15}>
        <LinearGradient
          colors={['rgba(102, 126, 234, 0.1)', 'rgba(118, 75, 162, 0.1)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradient}
        >
          {icon && (
            <View style={styles.iconContainer}>
              <Ionicons name={icon} size={24} color={colors.neonCyan} />
            </View>
          )}
          
          <DynamicCounter
            endValue={value}
            delay={delay + 200}
            style={[
              styles.value,
              { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
            ]}
          />
          
          <Text style={[
            styles.label,
            { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
          ]}>
            {label}
          </Text>
        </LinearGradient>
      </GlassmorphicCard>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minWidth: 160,
  },
  gradient: {
    alignItems: 'center',
    padding: spacing.md,
  },
  iconContainer: {
    marginBottom: spacing.sm,
  },
  value: {
    fontSize: typography.fontSize['3xl'],
    fontWeight: typography.fontWeight.extrabold,
    marginBottom: spacing.xs,
  },
  label: {
    fontSize: typography.fontSize.sm,
    textAlign: 'center',
  },
});
