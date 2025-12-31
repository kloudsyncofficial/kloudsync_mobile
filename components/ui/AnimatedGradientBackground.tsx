import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  Easing,
  interpolate,
} from 'react-native-reanimated';
import { colors } from '../../constants/theme';

const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient);

interface Props {
  colors?: string[];
  style?: any;
}

export function AnimatedGradientBackground({ 
  colors: customColors = colors.gradient.ambient,
  style 
}: Props) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withRepeat(
      withTiming(1, {
        duration: 8000,
        easing: Easing.inOut(Easing.ease),
      }),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    const start = interpolate(progress.value, [0, 1], [0, 0.2]);
    const end = interpolate(progress.value, [0, 1], [1, 0.8]);

    return {
      opacity: interpolate(progress.value, [0, 0.5, 1], [0.9, 1, 0.9]),
    };
  });

  return (
    <View style={[StyleSheet.absoluteFill, style]}>
      <AnimatedLinearGradient
        colors={customColors}
        style={[StyleSheet.absoluteFill, animatedStyle]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      />
    </View>
  );
}
