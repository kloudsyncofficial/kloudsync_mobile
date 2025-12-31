import { StyleSheet, View, Text, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../hooks/useTheme';
import { colors, spacing, borderRadius, shadows, typography } from '../../constants/theme';
import { TechBadge } from '../../components/ui/TechBadge';
import { leadership, vision, mission, technologies, industries } from '../../constants/data';
import { Ionicons } from '@expo/vector-icons';

export default function AboutScreen() {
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
          About Us
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Vision & Mission */}
        <View style={[
          styles.card,
          { backgroundColor: isDark ? colors.card.dark : colors.card.light },
        ]}>
          <Text style={[
            styles.cardTitle,
            { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
          ]}>
            Our Vision
          </Text>
          <Text style={[
            styles.cardText,
            { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
          ]}>
            {vision}
          </Text>
        </View>

        <View style={[
          styles.card,
          { backgroundColor: isDark ? colors.card.dark : colors.card.light },
        ]}>
          <Text style={[
            styles.cardTitle,
            { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
          ]}>
            Our Mission
          </Text>
          <Text style={[
            styles.cardText,
            { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
          ]}>
            {mission}
          </Text>
        </View>

        {/* Leadership */}
        <Text style={[
          styles.sectionTitle,
          { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
        ]}>
          Leadership Team
        </Text>
        
        {leadership.map((leader, index) => (
          <View
            key={index}
            style={[
              styles.leaderCard,
              { backgroundColor: isDark ? colors.card.dark : colors.card.light },
            ]}
          >
            <View style={[
              styles.avatar,
              { backgroundColor: colors.primary + '20' },
            ]}>
              <Text style={styles.avatarText}>{leader.initials}</Text>
            </View>
            <View style={styles.leaderInfo}>
              <Text style={[
                styles.leaderName,
                { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
              ]}>
                {leader.name}
              </Text>
              <Text style={[
                styles.leaderRole,
                { color: colors.primary },
              ]}>
                {leader.role}
              </Text>
              <Text style={[
                styles.leaderDescription,
                { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
              ]}>
                {leader.description}
              </Text>
            </View>
          </View>
        ))}

        {/* Technologies */}
        <Text style={[
          styles.sectionTitle,
          { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
        ]}>
          Technologies We Work With
        </Text>

        <Text style={[
          styles.subsectionTitle,
          { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
        ]}>
          Cloud Platforms
        </Text>
        <View style={styles.techGrid}>
          {technologies.cloud.map((tech, index) => (
            <TechBadge key={index} name={tech.name} icon={tech.icon as keyof typeof Ionicons.glyphMap} />
          ))}
        </View>

        <Text style={[
          styles.subsectionTitle,
          { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
        ]}>
          DevOps Tools
        </Text>
        <View style={styles.techGrid}>
          {technologies.devops.map((tech, index) => (
            <TechBadge key={index} name={tech.name} icon={tech.icon as keyof typeof Ionicons.glyphMap} />
          ))}
        </View>

        <Text style={[
          styles.subsectionTitle,
          { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
        ]}>
          Development
        </Text>
        <View style={styles.techGrid}>
          {technologies.development.map((tech, index) => (
            <TechBadge key={index} name={tech.name} icon={tech.icon as keyof typeof Ionicons.glyphMap} />
          ))}
        </View>

        {/* Industries */}
        <Text style={[
          styles.sectionTitle,
          { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
        ]}>
          Industries We Serve
        </Text>
        
        <View style={styles.industriesGrid}>
          {industries.map((industry, index) => (
            <View key={index} style={styles.industryItem}>
              <Ionicons
                name={industry.icon as keyof typeof Ionicons.glyphMap}
                size={24}
                color={colors.primary}
              />
              <Text style={[
                styles.industryText,
                { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
              ]}>
                {industry.name}
              </Text>
            </View>
          ))}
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
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  sectionTitle: {
    fontSize: typography.fontSize['2xl'],
    fontWeight: typography.fontWeight.bold,
    marginTop: spacing.lg,
    marginBottom: spacing.md,
  },
  subsectionTitle: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  card: {
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.md,
  },
  cardTitle: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.semibold,
    marginBottom: spacing.sm,
  },
  cardText: {
    fontSize: typography.fontSize.base,
    lineHeight: typography.fontSize.base * 1.6,
  },
  leaderCard: {
    flexDirection: 'row',
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.md,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: borderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  avatarText: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
  },
  leaderInfo: {
    flex: 1,
  },
  leaderName: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    marginBottom: spacing.xs,
  },
  leaderRole: {
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.medium,
    marginBottom: spacing.sm,
  },
  leaderDescription: {
    fontSize: typography.fontSize.sm,
    lineHeight: typography.fontSize.sm * 1.5,
  },
  techGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: spacing.md,
  },
  industriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  industryItem: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  industryText: {
    fontSize: typography.fontSize.sm,
    flex: 1,
  },
});
