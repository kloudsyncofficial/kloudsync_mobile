import { StyleSheet, Text, TouchableOpacity, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, borderRadius, shadows, typography } from '../../constants/theme';
import { useTheme } from '../../hooks/useTheme';

interface ContactButtonProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
  type: 'email' | 'phone' | 'whatsapp' | 'address';
}

export function ContactButton({ icon, label, value, type }: ContactButtonProps) {
  const { isDark } = useTheme();

  const handlePress = () => {
    let url = '';
    switch (type) {
      case 'email':
        url = `mailto:${value}`;
        break;
      case 'phone':
        url = `tel:${value.replace(/\s/g, '')}`;
        break;
      case 'whatsapp':
        url = `https://wa.me/${value.replace(/\+/g, '').replace(/\s/g, '')}`;
        break;
      case 'address':
        const query = encodeURIComponent(value);
        url = `https://www.google.com/maps/search/?api=1&query=${query}`;
        break;
    }
    
    if (url) {
      Linking.openURL(url);
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.container,
        { backgroundColor: isDark ? colors.card.dark : colors.card.light },
      ]}
      onPress={handlePress}
      activeOpacity={0.7}
    >
      <Ionicons name={icon} size={24} color={colors.primary} />
      <Text style={[
        styles.label,
        { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
      ]}>
        {label}
      </Text>
      <Text style={[
        styles.value,
        { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
      ]}>
        {value}
      </Text>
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
  label: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  value: {
    fontSize: typography.fontSize.base,
    fontWeight: typography.fontWeight.semibold,
  },
});
