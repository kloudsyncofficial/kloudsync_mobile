import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { colors, spacing, borderRadius, typography, shadows } from '../../constants/theme';

interface BlogCardProps {
  title: string;
  description: string;
  readTime: string;
  tags: string[];
  category: string;
  onPress?: () => void;
}

export function BlogCard({ title, description, readTime, tags, category, onPress }: BlogCardProps) {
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
        <View style={[styles.categoryBadge, { backgroundColor: colors.primary + '20' }]}>
          <Text style={[styles.categoryText, { color: colors.primary }]}>{category}</Text>
        </View>
      </View>

      <Text style={[
        styles.title,
        { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
      ]}>
        {title}
      </Text>

      <Text style={[
        styles.description,
        { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
      ]}>
        {description}
      </Text>

      <View style={styles.footer}>
        <View style={styles.meta}>
          <Ionicons
            name="time-outline"
            size={16}
            color={isDark ? colors.text.tertiary.dark : colors.text.tertiary.light}
          />
          <Text style={[
            styles.metaText,
            { color: isDark ? colors.text.tertiary.dark : colors.text.tertiary.light },
          ]}>
            {readTime}
          </Text>
        </View>

        <View style={styles.tags}>
          {tags.slice(0, 2).map((tag, index) => (
            <View key={index} style={[
              styles.tag,
              { backgroundColor: isDark ? colors.surface.dark : colors.surface.light },
            ]}>
              <Text style={[
                styles.tagText,
                { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
              ]}>
                {tag}
              </Text>
            </View>
          ))}
        </View>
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
    marginBottom: spacing.sm,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  categoryText: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.semibold,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing.sm,
    lineHeight: typography.fontSize.lg * 1.4,
  },
  description: {
    fontSize: typography.fontSize.sm,
    lineHeight: typography.fontSize.sm * 1.5,
    marginBottom: spacing.md,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  metaText: {
    fontSize: typography.fontSize.xs,
  },
  tags: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  tag: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
  },
  tagText: {
    fontSize: typography.fontSize.xs,
  },
});
