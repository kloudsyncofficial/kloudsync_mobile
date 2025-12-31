import { StyleSheet, View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { colors, spacing, borderRadius, typography, shadows } from '../../constants/theme';
import { TrainingModuleCard } from '../../components/ui/TrainingModuleCard';
import { PipelineAnimation } from '../../components/ui/PipelineAnimation';
import { ServerPulse } from '../../components/ui/ServerPulse';
import { trainingModules, trainingHighlights } from '../../constants/data';
import { useAlert } from '@/template';

export default function TrainingScreen() {
  const { isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const { showAlert } = useAlert();

  const handleEnroll = () => {
    showAlert(
      'Enroll in Training',
      'Contact us to start your DevOps journey:\n\nEmail: kloudsyncofficial@gmail.com\nPhone: +91 9384763917'
    );
  };

  return (
    <View style={[
      styles.container,
      { backgroundColor: isDark ? colors.background.dark : colors.background.light },
    ]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: spacing.xl }}
      >
        {/* Hero Section */}
        <LinearGradient
          colors={isDark ? colors.gradient.dark : colors.gradient.primary}
          style={[styles.hero, { paddingTop: insets.top + spacing.lg }]}
        >
          <View style={styles.heroContent}>
            <ServerPulse size={80} />
            <Text style={styles.heroTitle}>Master DevOps & Cloud</Text>
            <Text style={styles.heroDescription}>
              Transform your career with industry-leading DevOps training. Learn from experts and become job-ready.
            </Text>
          </View>

          {/* Highlights Grid */}
          <View style={styles.highlightsGrid}>
            {trainingHighlights.map((item, index) => (
              <View key={index} style={styles.highlightItem}>
                <Ionicons name={item.icon as keyof typeof Ionicons.glyphMap} size={24} color="#FFFFFF" />
                <Text style={styles.highlightValue}>{item.value}</Text>
                <Text style={styles.highlightLabel}>{item.label}</Text>
              </View>
            ))}
          </View>
        </LinearGradient>

        {/* DevOps Lifecycle */}
        <View style={styles.section}>
          <Text style={[
            styles.sectionTitle,
            { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
          ]}>
            The DevOps Lifecycle
          </Text>
          <PipelineAnimation />
          <View style={styles.lifecycleGrid}>
            {[
              { icon: 'list', title: 'Plan', desc: 'Agile practices & iterative development' },
              { icon: 'hammer', title: 'Build', desc: 'Package apps & manage containers' },
              { icon: 'flask', title: 'Test', desc: 'Automated testing & validation' },
              { icon: 'rocket', title: 'Deploy', desc: 'Continuous deployment automation' },
              { icon: 'settings', title: 'Operate', desc: 'End-to-end service delivery' },
              { icon: 'analytics', title: 'Monitor', desc: 'Track performance & uptime' },
            ].map((phase, index) => (
              <View
                key={index}
                style={[
                  styles.lifecycleCard,
                  { backgroundColor: isDark ? colors.card.dark : colors.card.light },
                ]}
              >
                <Ionicons
                  name={phase.icon as keyof typeof Ionicons.glyphMap}
                  size={32}
                  color={colors.primary}
                />
                <Text style={[
                  styles.lifecycleTitle,
                  { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
                ]}>
                  {phase.title}
                </Text>
                <Text style={[
                  styles.lifecycleDesc,
                  { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
                ]}>
                  {phase.desc}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Training Modules */}
        <View style={styles.section}>
          <Text style={[
            styles.sectionTitle,
            { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
          ]}>
            Comprehensive Training Modules
          </Text>
          <Text style={[
            styles.sectionSubtitle,
            { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
          ]}>
            2+ Months • Hands-On Labs • Real-World Projects
          </Text>

          {trainingModules.map((module) => (
            <TrainingModuleCard
              key={module.id}
              icon={module.icon as keyof typeof Ionicons.glyphMap}
              title={module.title}
              topics={module.topics}
            />
          ))}
        </View>

        {/* CTA Section */}
        <View style={styles.section}>
          <View style={[
            styles.ctaCard,
            { backgroundColor: isDark ? colors.card.dark : colors.card.light },
          ]}>
            <Ionicons name="school" size={48} color={colors.primary} />
            <Text style={[
              styles.ctaTitle,
              { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
            ]}>
              Ready to Transform Your Career?
            </Text>
            <Text style={[
              styles.ctaDescription,
              { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
            ]}>
              Join our comprehensive DevOps training program and become a certified cloud engineer
            </Text>
            <TouchableOpacity
              style={styles.enrollButton}
              onPress={handleEnroll}
              activeOpacity={0.8}
            >
              <Text style={styles.enrollButtonText}>Enroll Now</Text>
              <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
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
  heroContent: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  heroTitle: {
    fontSize: typography.fontSize['4xl'],
    fontWeight: typography.fontWeight.bold,
    color: '#FFFFFF',
    textAlign: 'center',
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  heroDescription: {
    fontSize: typography.fontSize.lg,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    lineHeight: typography.fontSize.lg * 1.5,
  },
  highlightsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  highlightItem: {
    width: '48%',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: borderRadius.md,
    padding: spacing.md,
    alignItems: 'center',
  },
  highlightValue: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    color: '#FFFFFF',
    marginTop: spacing.xs,
  },
  highlightLabel: {
    fontSize: typography.fontSize.sm,
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: spacing.xs,
  },
  section: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  sectionTitle: {
    fontSize: typography.fontSize['3xl'],
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing.sm,
  },
  sectionSubtitle: {
    fontSize: typography.fontSize.base,
    marginBottom: spacing.lg,
  },
  lifecycleGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginTop: spacing.lg,
  },
  lifecycleCard: {
    width: '48%',
    borderRadius: borderRadius.md,
    padding: spacing.md,
    alignItems: 'center',
    ...shadows.sm,
  },
  lifecycleTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  lifecycleDesc: {
    fontSize: typography.fontSize.xs,
    textAlign: 'center',
    lineHeight: typography.fontSize.xs * 1.5,
  },
  ctaCard: {
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    alignItems: 'center',
    ...shadows.lg,
  },
  ctaTitle: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    textAlign: 'center',
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  ctaDescription: {
    fontSize: typography.fontSize.base,
    textAlign: 'center',
    lineHeight: typography.fontSize.base * 1.5,
    marginBottom: spacing.lg,
  },
  enrollButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: borderRadius.md,
    gap: spacing.sm,
  },
  enrollButtonText: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: '#FFFFFF',
  },
});
