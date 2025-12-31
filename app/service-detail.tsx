import { StyleSheet, View, Text, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../hooks/useTheme';
import { colors, spacing, borderRadius, typography, shadows } from '../constants/theme';
import { services } from '../constants/data';

export default function ServiceDetailScreen() {
  const { id } = useLocalSearchParams();
  const { isDark } = useTheme();
  
  const service = services.find(s => s.id === Number(id));

  if (!service) {
    return (
      <View style={[
        styles.container,
        { backgroundColor: isDark ? colors.background.dark : colors.background.light },
      ]}>
        <Text style={[
          styles.errorText,
          { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
        ]}>
          Service not found
        </Text>
      </View>
    );
  }

  return (
    <View style={[
      styles.container,
      { backgroundColor: isDark ? colors.background.dark : colors.background.light },
    ]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={[
          styles.header,
          { backgroundColor: isDark ? colors.surface.dark : colors.surface.light },
        ]}>
          <View style={[
            styles.iconContainer,
            { backgroundColor: isDark ? colors.primary + '20' : colors.primary + '10' },
          ]}>
            <Ionicons name={service.icon as keyof typeof Ionicons.glyphMap} size={40} color={colors.primary} />
          </View>
          <Text style={[
            styles.title,
            { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
          ]}>
            {service.title}
          </Text>
          <Text style={[
            styles.description,
            { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
          ]}>
            {service.description}
          </Text>
        </View>

        {/* Features */}
        <View style={styles.section}>
          <Text style={[
            styles.sectionTitle,
            { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
          ]}>
            Key Features
          </Text>
          
          {service.features.map((feature, index) => (
            <View key={index} style={styles.featureItem}>
              <View style={[
                styles.bullet,
                { backgroundColor: colors.primary },
              ]}>
                <Ionicons name="checkmark" size={16} color="#FFFFFF" />
              </View>
              <Text style={[
                styles.featureText,
                { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
              ]}>
                {feature}
              </Text>
            </View>
          ))}
        </View>

        {/* Benefits */}
        <View style={styles.section}>
          <Text style={[
            styles.sectionTitle,
            { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
          ]}>
            Why Choose This Service
          </Text>
          
          <View style={[
            styles.benefitCard,
            { backgroundColor: isDark ? colors.card.dark : colors.card.light },
          ]}>
            <Ionicons name="trending-up" size={24} color={colors.accent} />
            <View style={styles.benefitContent}>
              <Text style={[
                styles.benefitTitle,
                { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
              ]}>
                Improved Efficiency
              </Text>
              <Text style={[
                styles.benefitText,
                { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
              ]}>
                Streamline operations and reduce time-to-market
              </Text>
            </View>
          </View>

          <View style={[
            styles.benefitCard,
            { backgroundColor: isDark ? colors.card.dark : colors.card.light },
          ]}>
            <Ionicons name="shield-checkmark" size={24} color={colors.accent} />
            <View style={styles.benefitContent}>
              <Text style={[
                styles.benefitTitle,
                { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
              ]}>
                Enhanced Security
              </Text>
              <Text style={[
                styles.benefitText,
                { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
              ]}>
                Enterprise-grade security and compliance
              </Text>
            </View>
          </View>

          <View style={[
            styles.benefitCard,
            { backgroundColor: isDark ? colors.card.dark : colors.card.light },
          ]}>
            <Ionicons name="cash" size={24} color={colors.accent} />
            <View style={styles.benefitContent}>
              <Text style={[
                styles.benefitTitle,
                { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
              ]}>
                Cost Optimization
              </Text>
              <Text style={[
                styles.benefitText,
                { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
              ]}>
                Reduce infrastructure and operational costs
              </Text>
            </View>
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
  scrollContent: {
    paddingBottom: spacing.xl,
  },
  header: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: borderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: typography.fontSize['3xl'],
    fontWeight: typography.fontWeight.bold,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  description: {
    fontSize: typography.fontSize.base,
    textAlign: 'center',
    lineHeight: typography.fontSize.base * 1.5,
  },
  section: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
  },
  sectionTitle: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing.md,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  bullet: {
    width: 24,
    height: 24,
    borderRadius: borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  featureText: {
    flex: 1,
    fontSize: typography.fontSize.base,
    lineHeight: typography.fontSize.base * 1.5,
  },
  benefitCard: {
    flexDirection: 'row',
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.md,
  },
  benefitContent: {
    flex: 1,
    marginLeft: spacing.md,
  },
  benefitTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    marginBottom: spacing.xs,
  },
  benefitText: {
    fontSize: typography.fontSize.sm,
    lineHeight: typography.fontSize.sm * 1.5,
  },
  errorText: {
    fontSize: typography.fontSize.lg,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
});
