import { StyleSheet, View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useTheme } from '../../hooks/useTheme';
import { colors, spacing, borderRadius, typography, shadows } from '../../constants/theme';
import { MetricCard } from '../../components/ui/MetricCard';
import { ServiceCard } from '../../components/ui/ServiceCard';
import { AdvantageCard } from '../../components/ui/AdvantageCard';
import { FloatingClouds } from '../../components/ui/FloatingClouds';
import { ServerPulse } from '../../components/ui/ServerPulse';
import { companyInfo, metrics, services, advantages } from '../../constants/data';

export default function HomeScreen() {
  const { isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View style={[
      styles.container,
      { backgroundColor: isDark ? colors.background.dark : colors.background.light },
    ]}>
      <FloatingClouds />
      
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: spacing.xl }}
      >
        {/* Hero Section */}
        <LinearGradient
          colors={isDark ? colors.gradient.dark : colors.gradient.primary}
          style={[styles.hero, { paddingTop: insets.top + spacing.lg }]}
        >
          <View style={styles.heroHeader}>
            <View>
              <Text style={styles.heroTitle}>{companyInfo.name}</Text>
              <Text style={styles.heroTagline}>{companyInfo.tagline}</Text>
            </View>
            <View style={styles.logoContainer}>
              <ServerPulse size={56} />
            </View>
          </View>
          
          <Text style={styles.heroDescription}>{companyInfo.description}</Text>
          
          <TouchableOpacity
            style={styles.ctaButton}
            onPress={() => router.push('/(tabs)/contact')}
            activeOpacity={0.8}
          >
            <Text style={styles.ctaButtonText}>Book Free Consultation</Text>
            <Ionicons name="arrow-forward" size={20} color={colors.primary} />
          </TouchableOpacity>
        </LinearGradient>

        {/* Metrics Section */}
        <View style={styles.section}>
          <View style={styles.metricsGrid}>
            {metrics.map((metric, index) => (
              <View key={index} style={styles.metricItem}>
                <MetricCard value={metric.value} label={metric.label} />
              </View>
            ))}
          </View>
        </View>

        {/* Services Preview */}
        <View style={styles.section}>
          <Text style={[
            styles.sectionTitle,
            { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
          ]}>
            Our Services
          </Text>
          
          {services.slice(0, 3).map((service) => (
            <ServiceCard
              key={service.id}
              icon={service.icon as keyof typeof Ionicons.glyphMap}
              title={service.title}
              description={service.description}
              onPress={() => router.push({
                pathname: '/service-detail',
                params: { id: service.id },
              })}
            />
          ))}
          
          <TouchableOpacity
            style={styles.viewAllButton}
            onPress={() => router.push('/(tabs)/services')}
            activeOpacity={0.7}
          >
            <Text style={styles.viewAllText}>View All Services</Text>
            <Ionicons name="arrow-forward" size={18} color={colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Advantages Section */}
        <View style={[
          styles.section,
          { backgroundColor: isDark ? colors.surface.dark : colors.surface.light },
        ]}>
          <Text style={[
            styles.sectionTitle,
            { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
          ]}>
            Why Choose Kloudsync
          </Text>
          
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.advantagesScroll}
          >
            {advantages.map((advantage, index) => (
              <AdvantageCard
                key={index}
                icon={advantage.icon as keyof typeof Ionicons.glyphMap}
                title={advantage.title}
                description={advantage.description}
              />
            ))}
          </ScrollView>
        </View>

        {/* CTA Section */}
        <View style={styles.section}>
          <View style={[
            styles.ctaCard,
            { backgroundColor: isDark ? colors.card.dark : colors.card.light },
          ]}>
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
              Book a free 30-minute consultation with our experts
            </Text>
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => router.push('/(tabs)/contact')}
              activeOpacity={0.8}
            >
              <Text style={styles.primaryButtonText}>Get Started</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  hero: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  heroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.lg,
  },
  logoContainer: {
    width: 56,
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: typography.fontSize['4xl'],
    fontWeight: typography.fontWeight.bold,
    color: '#FFFFFF',
    marginBottom: spacing.xs,
  },
  heroTagline: {
    fontSize: typography.fontSize.lg,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: typography.fontWeight.medium,
  },
  heroDescription: {
    fontSize: typography.fontSize.xl,
    color: '#FFFFFF',
    lineHeight: typography.fontSize.xl * 1.5,
    marginBottom: spacing.xl,
  },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.md,
    gap: spacing.sm,
  },
  ctaButtonText: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.primary,
  },
  section: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  sectionTitle: {
    fontSize: typography.fontSize['3xl'],
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing.lg,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  metricItem: {
    width: '48%',
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  viewAllText: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.semibold,
    color: colors.primary,
  },
  advantagesScroll: {
    paddingRight: spacing.lg,
  },
  ctaCard: {
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    alignItems: 'center',
    ...shadows.lg,
  },
  ctaCardTitle: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  ctaCardDescription: {
    fontSize: typography.fontSize.base,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  primaryButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: borderRadius.md,
  },
  primaryButtonText: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: '#FFFFFF',
  },
});
