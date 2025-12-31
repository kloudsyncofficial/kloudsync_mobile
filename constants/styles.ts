import { StyleSheet } from 'react-native';
import { colors, typography, spacing, borderRadius, shadows } from './theme';

export const createThemedStyles = (isDark: boolean) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: isDark ? colors.background.dark : colors.background.light,
  },
  
  section: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.lg,
  },
  
  card: {
    backgroundColor: isDark ? colors.card.dark : colors.card.light,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    ...shadows.md,
  },
  
  cardElevated: {
    backgroundColor: isDark ? colors.card.dark : colors.card.light,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.lg,
  },
  
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  // Typography
  h1: {
    fontSize: typography.fontSize['4xl'],
    fontWeight: typography.fontWeight.bold,
    color: isDark ? colors.text.primary.dark : colors.text.primary.light,
    lineHeight: typography.fontSize['4xl'] * typography.lineHeight.tight,
  },
  
  h2: {
    fontSize: typography.fontSize['3xl'],
    fontWeight: typography.fontWeight.bold,
    color: isDark ? colors.text.primary.dark : colors.text.primary.light,
    lineHeight: typography.fontSize['3xl'] * typography.lineHeight.tight,
  },
  
  h3: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.semibold,
    color: isDark ? colors.text.primary.dark : colors.text.primary.light,
    lineHeight: typography.fontSize['2xl'] * typography.lineHeight.normal,
  },
  
  h4: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.semibold,
    color: isDark ? colors.text.primary.dark : colors.text.primary.light,
    lineHeight: typography.fontSize.xl * typography.lineHeight.normal,
  },
  
  body: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.normal,
    color: isDark ? colors.text.secondary.dark : colors.text.secondary.light,
    lineHeight: typography.fontSize.base * typography.lineHeight.relaxed,
  },
  
  bodySmall: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.normal,
    color: isDark ? colors.text.tertiary.dark : colors.text.tertiary.light,
    lineHeight: typography.fontSize.sm * typography.lineHeight.normal,
  },
  
  label: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    color: isDark ? colors.text.secondary.dark : colors.text.secondary.light,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});
