import { useEffect } from 'react';
import { Text, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedProps,
  useSharedValue,
  withDelay,
  withSpring,
} from 'react-native-reanimated';
import { typography } from '../../constants/theme';

const AnimatedText = Animated.createAnimatedComponent(Text);

interface Props {
  endValue: string;
  duration?: number;
  delay?: number;
  style?: any;
}

export function DynamicCounter({ endValue, duration = 2000, delay = 0, style }: Props) {
  const progress = useSharedValue(0);

  // Extract number from string (e.g., "100+" → 100, "99.9%" → 99.9)
  const numericValue = parseFloat(endValue.replace(/[^0-9.]/g, ''));
  const suffix = endValue.replace(/[0-9.]/g, '');
  const isDecimal = endValue.includes('.');

  useEffect(() => {
    progress.value = withDelay(
      delay,
      withSpring(numericValue, {
        damping: 20,
        stiffness: 90,
      })
    );
  }, []);

  const animatedProps = useAnimatedProps(() => {
    const value = Math.round(progress.value * (isDecimal ? 10 : 1)) / (isDecimal ? 10 : 1);
    return {
      text: isDecimal ? `${value.toFixed(1)}${suffix}` : `${Math.round(value)}${suffix}`,
    };
  });

  return (
    <AnimatedText
      style={style}
      animatedProps={animatedProps}
    />
  );
}
