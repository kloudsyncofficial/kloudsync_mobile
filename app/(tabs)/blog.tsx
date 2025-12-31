import { StyleSheet, View, Text, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { colors, spacing, typography } from '../../constants/theme';
import { BlogCard } from '../../components/ui/BlogCard';
import { CodeParticles } from '../../components/ui/CodeParticles';
import { blogPosts } from '../../constants/data';
import { useAlert } from '@/template';

export default function BlogScreen() {
  const { isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const { showAlert } = useAlert();

  const handleBlogPress = (title: string) => {
    showAlert(
      'Read Full Article',
      `Visit www.kloudsync.in/blog.html to read:\n\n"${title}"`
    );
  };

  return (
    <View style={[
      styles.container,
      { backgroundColor: isDark ? colors.background.dark : colors.background.light },
    ]}>
      <CodeParticles />
      
      <View style={[styles.header, { paddingTop: insets.top + spacing.md }]}>
        <View style={styles.headerContent}>
          <Ionicons
            name="newspaper"
            size={32}
            color={colors.primary}
          />
          <View style={styles.headerText}>
            <Text style={[
              styles.headerTitle,
              { color: isDark ? colors.text.primary.dark : colors.text.primary.light },
            ]}>
              DevOps & Cloud Insights
            </Text>
            <Text style={[
              styles.headerSubtitle,
              { color: isDark ? colors.text.secondary.dark : colors.text.secondary.light },
            ]}>
              Expert guides, best practices, and real-world solutions
            </Text>
          </View>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Text style={[
          styles.featuredLabel,
          { color: colors.accent },
        ]}>
          FEATURED
        </Text>

        {blogPosts.map((post) => (
          <BlogCard
            key={post.id}
            title={post.title}
            description={post.description}
            readTime={post.readTime}
            tags={post.tags}
            category={post.category}
            onPress={() => handleBlogPress(post.title)}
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
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  headerText: {
    flex: 1,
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
  featuredLabel: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    letterSpacing: 1.5,
    marginBottom: spacing.md,
  },
});
