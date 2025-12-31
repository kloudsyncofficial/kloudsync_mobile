import { StyleSheet, View, Text, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTheme } from '../../hooks/useTheme';
import { colors, spacing, typography } from '../../constants/theme';
import { AnimatedGradientBackground } from '../../components/ui/AnimatedGradientBackground';
import { FloatingDevOpsIcons } from '../../components/ui/FloatingDevOpsIcons';
import { PulsingLogo } from '../../components/ui/PulsingLogo';
import { PhysicsButton } from '../../components/ui/PhysicsButton';
import { PremiumMetricCard } from '../../components/ui/PremiumMetricCard';
import { PremiumServiceCard } from '../../components/ui/PremiumServiceCard';
import { GlassmorphicCard } from '../../components/ui/GlassmorphicCard';
import { companyInfo, metrics, services } from '../../constants/data';
import { useEffect } from 'react';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

export default function HomeScreen() {
  const { isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  // Hero animation values
  const heroOpacity = useSharedValue(0);
  const heroScale = useSharedValue(0.9);
  const titleSlideY = useSharedValue(30);
  const subtitleSlideY = useSharedValue(30);

  useEffect(() => {
    // Staggered entrance animation
    heroOpacity.value = withTiming(1, { duration: 800 });
    heroScale.value = withSpring(1, { damping: 15, stiffness: 100 });
    
    titleSlideY.value = withDelay(200, withSpring(0, { damping: 20, stiffness: 120 }));
    subtitleSlideY.value = withDelay(400, withSpring(0, { damping: 20, stiffness: 120 }));
  }, []);

  const heroAnimatedStyle = useAnimatedStyle(() => ({
    opacity: heroOpacity.value,
    transform: [{ scale: heroScale.value }],
  }));

  const titleAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: titleSlideY.value }],
    opacity: titleSlideY.value === 0 ? 1 : 0,
  }));

  const subtitleAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: subtitleSlideY.value }],
    opacity: subtitleSlideY.value === 0 ? 1 : 0,
  }));

  return (
    <View style={styles.container}>
      {/* Animated Gradient Background */}
      <AnimatedGradientBackground />
      
      {/* Floating DevOps Icons */}
      <FloatingDevOpsIcons />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: spacing['3xl'] }}
      >
        {/* Premium Hero Section */}
        <View style={[styles.hero, { paddingTop: insets.top + spacing.xl }]}>
          <Animated.View style={[styles.heroContent, heroAnimatedStyle]}>
            {/* Pulsing Logo */}
            <PulsingLogo size={100} />

            {/* Company Name with stagger animation */}
            <Animated.View style={titleAnimatedStyle}>
              <Text style={styles.companyName}>{companyInfo.name}</Text>
            </Animated.View>

            <Animated.View style={subtitleAnimatedStyle}>
              <Text style={styles.heroTagline}>{companyInfo.tagline}</Text>
              <Text style={styles.heroDescription}>{companyInfo.description}</Text>
            </Animated.View>

            {/* Premium CTA Button */}
            <PhysicsButton
              variant="neon"
              onPress={() => router.push('/(tabs)/contact')}
              style={styles.ctaButton}
            >
              <Text style={styles.ctaButtonText}>Book Free Consultation</Text>
            </PhysicsButton>
          </Animated.View>
        </View>

        {/* Premium Metrics Section */}
        <View style={styles.section}>
          <View style={styles.metricsGrid}>
            {metrics.map((metric, index) => (
              <PremiumMetricCard
                key={index}
                value={metric.value}
                label={metric.label}
                icon={
                  index === 0 ? 'checkmark-done' :
                  index === 1 ? 'trending-up' :
                  index === 2 ? 'people' : 'headset'
                }
                delay={600 + index * 100}
              />
            ))}
          </View>
        </View>

        {/* Premium Services Section */}
        <View style={styles.section}>
          <GlassmorphicCard intensity={15} style={styles.sectionHeader}>
            <Text style={[
              styles.sectionTitle,
              { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
            ]}>
              Premium Services
            </Text>
            <Text style={[
              styles.sectionSubtitle,
              { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
            ]}>
              Elite DevOps & Cloud Solutions
            </Text>
          </GlassmorphicCard>

          {services.slice(0, 4).map((service, index) => (
            <PremiumServiceCard
              key={service.id}
              icon={service.icon as any}
              title={service.title}
              description={service.description}
              delay={800 + index * 100}
              onPress={() => router.push({
                pathname: '/service-detail',
                params: { id: service.id },
              })}
            />
          ))}

          <PhysicsButton
            variant="secondary"
            onPress={() => router.push('/(tabs)/services')}
            style={styles.viewAllButton}
          >
            <Text style={styles.viewAllText}>Explore All Services</Text>
          </PhysicsButton>
        </View>

        {/* Premium CTA Section */}
        <View style={styles.section}>
          <GlassmorphicCard intensity={25}>
            <View style={styles.ctaCard}>
              <Text style={[
                styles.ctaCardTitle,
                { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
              ]}>
                Ready to Transform Your Infrastructure?
              </Text>
              <Text style={[
                styles.ctaCardDescription,
                { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
              ]}>
                Join 50+ enterprises who trust us with their cloud journey
              </Text>
              <PhysicsButton
                variant="primary"
                onPress={() => router.push('/(tabs)/contact')}
                style={styles.finalCtaButton}
              >
                <Text style={styles.ctaButtonText}>Start Your Journey</Text>
              </PhysicsButton>
            </View>
          </GlassmorphicCard>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.dark,
  },
  hero: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing['2xl'],
  },
  heroContent: {
    alignItems: 'center',
  },
  companyName: {
    fontSize: typography.fontSize['6xl'],
    fontWeight: typography.fontWeight.extrabold,
    color: '#FFFFFF',
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
    textShadowColor: 'rgba(0, 242, 254, 0.5)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  heroTagline: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.semibold,
    color: colors.neonCyan,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  heroDescription: {
    fontSize: typography.fontSize.lg,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    lineHeight: typography.fontSize.lg * 1.6,
    marginBottom: spacing.xl,
    paddingHorizontal: spacing.md,
  },
  ctaButton: {
    width: '100%',
  },
  ctaButtonText: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: '#FFFFFF',
  },
  section: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  sectionHeader: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: typography.fontSize['4xl'],
    fontWeight: typography.fontWeight.extrabold,
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  sectionSubtitle: {
    fontSize: typography.fontSize.base,
    textAlign: 'center',
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  viewAllButton: {
    marginTop: spacing.md,
  },
  viewAllText: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.bold,
    color: '#FFFFFF',
  },
  ctaCard: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  ctaCardTitle: {
    fontSize: typography.fontSize['3xl'],
    fontWeight: typography.fontWeight.extrabold,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  ctaCardDescription: {
    fontSize: typography.fontSize.base,
    textAlign: 'center',
    marginBottom: spacing.xl,
    lineHeight: typography.fontSize.base * 1.5,
  },
  finalCtaButton: {
    width: '100%',
  },
});
