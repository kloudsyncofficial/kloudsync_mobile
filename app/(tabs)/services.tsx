import { StyleSheet, View, Text, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { colors, spacing, typography } from '../../constants/theme';
import { ServiceCard } from '../../components/ui/ServiceCard';
import { services } from '../../constants/data';

export default function ServicesScreen() {
  const { isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();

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
          Our Services
        </Text>
        <Text style={[
          styles.headerSubtitle,
          { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
        ]}>
          Comprehensive IT solutions for modern enterprises
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            icon={service.icon as keyof typeof Ionicons.glyphMap}
            title={service.title}
            description={service.description}
            onPress={() => router.push({
              pathname: '/service-detail',
              params: { id: service.id },
            })}
          />
        ))}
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
    lineHeight: typography.fontSize.base * 1.5,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
});
