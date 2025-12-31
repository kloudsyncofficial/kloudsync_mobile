import { StyleSheet, View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography } from '../../constants/theme';
import { useTheme } from '../../hooks/useTheme';

interface AdvantageCardProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
}

export function AdvantageCard({ icon, title, description }: AdvantageCardProps) {
  const { isDark } = useTheme();

  return (
    <View style={styles.container}>
      <View style={[
        styles.iconContainer,
        { backgroundColor: isDark ? colors.accent + '20' : colors.accent + '10' },
      ]}>
        <Ionicons name={icon} size={24} color={colors.accent} />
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    padding: spacing.md,
    minWidth: 150,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  title: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.semibold,
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  description: {
    fontSize: typography.fontSize.sm,
    textAlign: 'center',
    lineHeight: typography.fontSize.sm * 1.4,
  },
});
