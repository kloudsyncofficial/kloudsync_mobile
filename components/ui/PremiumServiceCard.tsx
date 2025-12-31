import { useEffect } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
} from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { GlassmorphicCard } from './GlassmorphicCard';
import { useTheme } from '../../hooks/useTheme';
import { colors, spacing, typography } from '../../constants/theme';

interface Props {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  delay?: number;
  onPress?: () => void;
}

export function PremiumServiceCard({ icon, title, description, delay = 0, onPress }: Props) {
  const { isDark } = useTheme();
  const slideY = useSharedValue(50);
  const opacity = useSharedValue(0);
  const scale = useSharedValue(1);

  useEffect(() => {
    slideY.value = withDelay(delay, withSpring(0, { damping: 15, stiffness: 150 }));
    opacity.value = withDelay(delay, withSpring(1));
  }, []);

  const tap = Gesture.Tap()
    .onBegin(() => {
      scale.value = withSpring(0.98, { damping: 15, stiffness: 400 });
    })
    .onFinalize(() => {
      scale.value = withSpring(1, { damping: 15, stiffness: 300 });
      if (onPress) onPress();
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: slideY.value },
      { scale: scale.value },
    ],
    opacity: opacity.value,
  }));

  return (
    <GestureDetector gesture={tap}>
      <Animated.View style={[styles.container, animatedStyle]}>
        <GlassmorphicCard intensity={20}>
          <LinearGradient
            colors={['rgba(102, 126, 234, 0.05)', 'rgba(118, 75, 162, 0.05)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.content}
          >
            <View style={styles.header}>
              <View style={[
                styles.iconContainer,
                { 
                  backgroundColor: isDark 
                    ? 'rgba(102, 126, 234, 0.2)' 
                    : 'rgba(102, 126, 234, 0.1)' 
                },
              ]}>
                <Ionicons name={icon} size={28} color={colors.neonCyan} />
              </View>
              
              <View style={styles.textContainer}>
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
            </View>

            <View style={styles.arrow}>
              <Ionicons 
                name="arrow-forward" 
                size={20} 
                color={colors.neonCyan} 
              />
            </View>
          </LinearGradient>
        </GlassmorphicCard>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: spacing.md,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: spacing.md,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing.xs,
  },
  description: {
    fontSize: typography.fontSize.sm,
    lineHeight: typography.fontSize.sm * 1.4,
  },
  arrow: {
    marginLeft: spacing.sm,
  },
});
