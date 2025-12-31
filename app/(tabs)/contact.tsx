import { StyleSheet, View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { colors, spacing, borderRadius, typography, shadows } from '../../constants/theme';
import { ContactButton } from '../../components/ui/ContactButton';
import { companyInfo } from '../../constants/data';

export default function ContactScreen() {
  const { isDark } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[
      styles.container,
      { backgroundColor: isDark ? colors.background.dark : colors.background.light },
    ]}>
      <View style={[styles.header, { paddingTop: insets.top + spacing.md }]}>
        <Text style={[
          styles.headerTitle,
          { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
        ]}>
          Contact Us
        </Text>
        <Text style={[
          styles.headerSubtitle,
          { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
        ]}>
          Get in touch with our team
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Consultation CTA */}
        <View style={[
          styles.ctaCard,
          { backgroundColor: colors.primary },
        ]}>
          <Ionicons name="calendar" size={32} color="#FFFFFF" />
          <Text style={styles.ctaTitle}>Book Free 30-Minute Consultation</Text>
          <Text style={styles.ctaDescription}>
            Discuss your infrastructure challenges with our experts
          </Text>
        </View>

        {/* Contact Methods */}
        <Text style={[
          styles.sectionTitle,
          { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
        ]}>
          Get In Touch
        </Text>

        <ContactButton
          icon="mail"
          label="Email"
          value={companyInfo.email}
          type="email"
        />

        <ContactButton
          icon="call"
          label="Phone"
          value={companyInfo.phone}
          type="phone"
        />

        <ContactButton
          icon="logo-whatsapp"
          label="WhatsApp"
          value={companyInfo.whatsapp}
          type="whatsapp"
        />

        <ContactButton
          icon="location"
          label="Address"
          value={companyInfo.address}
          type="address"
        />

        {/* Quick Actions */}
        <Text style={[
          styles.sectionTitle,
          { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
        ]}>
          Quick Actions
        </Text>

        <View style={styles.actionsGrid}>
          <TouchableOpacity
            style={[
              styles.actionCard,
              { backgroundColor: isDark ? colors.card.dark : colors.card.light },
            ]}
            activeOpacity={0.7}
          >
            <Ionicons name="document-text" size={28} color={colors.primary} />
            <Text style={[
              styles.actionText,
              { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
            ]}>
              Request Quote
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.actionCard,
              { backgroundColor: isDark ? colors.card.dark : colors.card.light },
            ]}
            activeOpacity={0.7}
          >
            <Ionicons name="briefcase" size={28} color={colors.primary} />
            <Text style={[
              styles.actionText,
              { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
            ]}>
              View Case Studies
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.actionCard,
              { backgroundColor: isDark ? colors.card.dark : colors.card.light },
            ]}
            activeOpacity={0.7}
          >
            <Ionicons name="people" size={28} color={colors.primary} />
            <Text style={[
              styles.actionText,
              { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
            ]}>
              Join Our Team
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.actionCard,
              { backgroundColor: isDark ? colors.card.dark : colors.card.light },
            ]}
            activeOpacity={0.7}
          >
            <Ionicons name="help-circle" size={28} color={colors.primary} />
            <Text style={[
              styles.actionText,
              { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
            ]}>
              Support
            </Text>
          </TouchableOpacity>
        </View>

        {/* Business Hours */}
        <View style={[
          styles.infoCard,
          { backgroundColor: isDark ? colors.card.dark : colors.card.light },
        ]}>
          <Ionicons name="time" size={24} color={colors.primary} />
          <View style={styles.infoContent}>
            <Text style={[
              styles.infoTitle,
              { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
            ]}>
              Business Hours
            </Text>
            <Text style={[
              styles.infoText,
              { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
            ]}>
              Monday - Friday: 9:00 AM - 6:00 PM IST
            </Text>
            <Text style={[
              styles.infoText,
              { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
            ]}>
              24/7 Support Available for Enterprise Clients
            </Text>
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
  header: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },
  headerTitle: {
    fontSize: typography.fontSize['3xl'],
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    fontSize: typography.fontSize.base,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  ctaCard: {
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    alignItems: 'center',
    marginBottom: spacing.xl,
    ...shadows.lg,
  },
  ctaTitle: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: '#FFFFFF',
    marginTop: spacing.md,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  ctaDescription: {
    fontSize: typography.fontSize.base,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing.md,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  actionCard: {
    width: '48%',
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    alignItems: 'center',
    ...shadows.md,
  },
  actionText: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
    marginTop: spacing.sm,
    textAlign: 'center',
  },
  infoCard: {
    flexDirection: 'row',
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    ...shadows.md,
  },
  infoContent: {
    flex: 1,
    marginLeft: spacing.md,
  },
  infoTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    marginBottom: spacing.xs,
  },
  infoText: {
    fontSize: typography.fontSize.sm,
    lineHeight: typography.fontSize.sm * 1.5,
  },
});
