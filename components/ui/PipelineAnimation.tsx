import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  withDelay,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing } from '../../constants/theme';

interface PipelineStepProps {
  icon: keyof typeof Ionicons.glyphMap;
  delay: number;
  index: number;
}

function PipelineStep({ icon, delay, index }: PipelineStepProps) {
  const scale = useSharedValue(0.8);
  const opacity = useSharedValue(0.3);

  useEffect(() => {
    scale.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(1.2, { duration: 600, easing: Easing.out(Easing.ease) }),
          withTiming(0.8, { duration: 600, easing: Easing.in(Easing.ease) })
        ),
        -1,
        false
      )
    );

    opacity.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(1, { duration: 600 }),
          withTiming(0.3, { duration: 600 })
        ),
        -1,
        false
      )
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.step, animatedStyle]}>
      <Ionicons name={icon} size={24} color={colors.primary} />
    </Animated.View>
  );
}

export function PipelineAnimation() {
  const steps = [
    { icon: 'code-slash' as const, delay: 0 },
    { icon: 'git-branch' as const, delay: 800 },
    { icon: 'build' as const, delay: 1600 },
    { icon: 'checkmark-circle' as const, delay: 2400 },
    { icon: 'rocket' as const, delay: 3200 },
  ];

  return (
    <View style={styles.container}>
      {steps.map((step, index) => (
        <View key={index} style={styles.stepContainer}>
          <PipelineStep {...step} index={index} />
          {index < steps.length - 1 && <View style={styles.connector} />}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.lg,
  },
  stepContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  step: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
  },
  connector: {
    width: 30,
    height: 2,
    backgroundColor: colors.primary + '40',
    marginHorizontal: spacing.xs,
  },
});
