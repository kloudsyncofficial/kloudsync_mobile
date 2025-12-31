import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { colors, spacing, borderRadius, typography, shadows } from '../../constants/theme';

interface JobCardProps {
  title: string;
  experience: string;
  location: string;
  description: string;
  onPress?: () => void;
}

export function JobCard({ title, experience, location, description, onPress }: JobCardProps) {
  const { isDark } = useTheme();

  return (
    <TouchableOpacity
      style={[
        styles.container,
        { backgroundColor: isDark ? colors.card.dark : colors.card.light },
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[
        styles.title,
        { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
      ]}>
        {title}
      </Text>

      <View style={styles.metaRow}>
        <View style={styles.metaItem}>
          <Ionicons
            name="briefcase-outline"
            size={16}
            color={isDark ? colors.text.secondary.dark : colors.text.secondary.light}
          />
          <Text style={[
            styles.metaText,
            { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
          ]}>
            {experience}
          </Text>
        </View>

        <View style={styles.metaItem}>
          <Ionicons
            name="location-outline"
            size={16}
            color={isDark ? colors.text.secondary.dark : colors.text.secondary.light}
          />
          <Text style={[
            styles.metaText,
            { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
          ]}>
            {location}
          </Text>
        </View>
      </View>

      <Text style={[
        styles.description,
        { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
      ]}>
        {description}
      </Text>

      <TouchableOpacity
        style={[styles.applyButton, { backgroundColor: colors.primary }]}
        onPress={onPress}
      >
        <Text style={styles.applyButtonText}>Apply Now</Text>
        <Ionicons name="arrow-forward" size={16} color="#FFFFFF" />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.md,
  },
  title: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing.sm,
  },
  metaRow: {
    flexDirection: 'row',
    gap: spacing.lg,
    marginBottom: spacing.md,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  metaText: {
    fontSize: typography.fontSize.sm,
  },
  description: {
    fontSize: typography.fontSize.sm,
    lineHeight: typography.fontSize.sm * 1.5,
    marginBottom: spacing.md,
  },
  applyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.sm,
    gap: spacing.xs,
  },
  applyButtonText: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
    color: '#FFFFFF',
  },
});
