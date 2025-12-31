import { StyleSheet, View, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, typography } from '../../constants/theme';
import { useTheme } from '../../hooks/useTheme';

interface TechBadgeProps {
  name: string;
  icon: keyof typeof Ionicons.glyphMap;
}

export function TechBadge({ name, icon }: TechBadgeProps) {
  const { isDark } = useTheme();

  return (
    <View style={[
      styles.container,
      {
        backgroundColor: isDark ? colors.surface.dark : colors.surface.light,
        borderColor: isDark ? colors.border.dark : colors.border.light,
      },
    ]}>
      <Ionicons
        name={icon}
        size={20}
        color={isDark ? colors.text.primary.dark : colors.text.primary.light}
      />
      <Text style={[
        styles.text,
        { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
      ]}>
        {name}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
  text: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    marginLeft: spacing.xs,
  },
});
