import { useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, shadows, typography } from '../../constants/theme';
import { useTheme } from '../../hooks/useTheme';

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

interface ServiceCardProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  onPress?: () => void;
}

export function ServiceCard({ icon, title, description, onPress }: ServiceCardProps) {
  const { isDark } = useTheme();
  const scale = useSharedValue(0.95);

  useEffect(() => {
    scale.value = withSpring(1, { damping: 15 });
  }, []);

  const handlePressIn = () => {
    scale.value = withTiming(0.97, { duration: 100 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15 });
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedTouchable
      style={[
        styles.container,
        { backgroundColor: isDark ? colors.card.dark : colors.card.light },
        animatedStyle,
      ]}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={0.9}
    >
      <View style={[
        styles.iconContainer,
        { backgroundColor: isDark ? colors.primary + '20' : colors.primary + '10' },
      ]}>
        <Ionicons name={icon} size={28} color={colors.primary} />
      </View>
      
      <View style={styles.content}>
        <Text style={[
          styles.title,
          { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
        ]}>
          {title}
        </Text>
        <Text style={[
          styles.description,
          { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
        ]}>
          {description}
        </Text>
      </View>
      
      <Ionicons
        name="chevron-forward"
        size={20}
        color={isDark ? colors.text.tertiary.dark : colors.text.tertiary.light}
      />
    </AnimatedTouchable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...shadows.md,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    marginBottom: spacing.xs,
  },
  description: {
    fontSize: typography.fontSize.sm,
    lineHeight: typography.fontSize.sm * 1.4,
  },
});
