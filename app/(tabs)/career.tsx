import { StyleSheet, View, Text, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { colors, spacing, borderRadius, typography, shadows } from '../../constants/theme';
import { JobCard } from '../../components/ui/JobCard';
import { FloatingClouds } from '../../components/ui/FloatingClouds';
import { jobOpenings } from '../../constants/data';
import { useAlert } from '@/template';

export default function CareerScreen() {
  const { isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const { showAlert } = useAlert();

  const handleApply = (jobTitle: string) => {
    showAlert(
      'Apply for Position',
      `To apply for ${jobTitle}, please send your resume to:\n\nEmail: kloudsyncofficial@gmail.com\nPhone: +91 9384763917`
    );
  };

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
          <Ionicons name="people" size={64} color="#FFFFFF" />
          <Text style={styles.heroTitle}>Join the Kloudsync Team</Text>
          <Text style={styles.heroDescription}>
            Build your career with a fast-growing DevOps & Cloud consulting company
          </Text>
        </LinearGradient>

        {/* Why Join Us */}
        <View style={styles.section}>
          <Text style={[
            styles.sectionTitle,
            { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
          ]}>
            Why Join Kloudsync?
          </Text>

          <View style={styles.benefitsGrid}>
            {[
              { icon: 'trending-up', title: 'Career Growth', desc: 'Rapid learning & advancement' },
              { icon: 'people', title: 'Great Team', desc: 'Work with certified experts' },
              { icon: 'rocket', title: 'Innovation', desc: 'Cutting-edge technologies' },
              { icon: 'gift', title: 'Benefits', desc: 'Competitive packages' },
            ].map((benefit, index) => (
              <View
                key={index}
                style={[
                  styles.benefitCard,
                  { backgroundColor: isDark ? colors.card.dark : colors.card.light },
                ]}
              >
                <Ionicons
                  name={benefit.icon as keyof typeof Ionicons.glyphMap}
                  size={32}
                  color={colors.primary}
                />
                <Text style={[
                  styles.benefitTitle,
                  { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
                ]}>
                  {benefit.title}
                </Text>
                <Text style={[
                  styles.benefitDesc,
                  { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
                ]}>
                  {benefit.desc}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Open Positions */}
        <View style={styles.section}>
          <Text style={[
            styles.sectionTitle,
            { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
          ]}>
            Open Positions
          </Text>
          <Text style={[
            styles.sectionSubtitle,
            { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
          ]}>
            {jobOpenings.length} positions available
          </Text>

          {jobOpenings.map((job) => (
            <JobCard
              key={job.id}
              title={job.title}
              experience={job.experience}
              location={job.location}
              description={job.description}
              onPress={() => handleApply(job.title)}
            />
          ))}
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
    alignItems: 'center',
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
  section: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  sectionTitle: {
    fontSize: typography.fontSize['3xl'],
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing.xs,
  },
  sectionSubtitle: {
    fontSize: typography.fontSize.base,
    marginBottom: spacing.lg,
  },
  benefitsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  benefitCard: {
    width: '48%',
    borderRadius: borderRadius.md,
    padding: spacing.md,
    alignItems: 'center',
    ...shadows.sm,
  },
  benefitTitle: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.semibold,
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  benefitDesc: {
    fontSize: typography.fontSize.xs,
    textAlign: 'center',
  },
});
