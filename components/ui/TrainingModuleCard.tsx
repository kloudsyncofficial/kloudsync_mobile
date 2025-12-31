import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { colors, spacing, borderRadius, typography, shadows } from '../../constants/theme';

interface TrainingModuleCardProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  topics: string[];
  onPress?: () => void;
}

export function TrainingModuleCard({ icon, title, topics, onPress }: TrainingModuleCardProps) {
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
      <View style={styles.header}>
        <View style={[
          styles.iconContainer,
          { backgroundColor: colors.primary + '20' },
        ]}>
          <Ionicons name={icon} size={28} color={colors.primary} />
        </View>
        <Text style={[
          styles.title,
          { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
        ]}>
          {title}
        </Text>
      </View>

      <View style={styles.topicsList}>
        {topics.slice(0, 5).map((topic, index) => (
          <View key={index} style={styles.topicItem}>
            <Ionicons
              name="checkmark-circle"
              size={16}
              color={colors.accent}
            />
            <Text style={[
              styles.topicText,
              { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
            ]}>
              {topic}
            </Text>
          </View>
        ))}
        {topics.length > 5 && (
          <Text style={[
            styles.moreText,
            { color: colors.primary },
          ]}>
            +{topics.length - 5} more topics
          </Text>
        )}
      </View>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
    gap: spacing.md,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    flex: 1,
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
  },
  topicsList: {
    gap: spacing.sm,
  },
  topicItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  topicText: {
    flex: 1,
    fontSize: typography.fontSize.sm,
    lineHeight: typography.fontSize.sm * 1.5,
  },
  moreText: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.semibold,
    marginTop: spacing.xs,
  },
});
