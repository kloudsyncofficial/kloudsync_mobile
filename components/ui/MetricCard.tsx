import { StyleSheet, View, Text } from 'react-native';
import { colors, spacing, borderRadius, shadows, typography } from '../../constants/theme';
import { useTheme } from '../../hooks/useTheme';

interface MetricCardProps {
  value: string;
  label: string;
}

export function MetricCard({ value, label }: MetricCardProps) {
  const { isDark } = useTheme();

  return (
    <View style={[
      styles.container,
      { backgroundColor: isDark ? colors.card.dark : colors.card.light },
    ]}>
      <Text style={[
        styles.value,
        { color: colors.primary },
      ]}>
        {value}
      </Text>
      <Text style={[
        styles.label,
        { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
      ]}>
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 100,
    ...shadows.md,
  },
  value: {
    fontSize: typography.fontSize['3xl'],
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing.xs,
  },
  label: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    textAlign: 'center',
  },
});
