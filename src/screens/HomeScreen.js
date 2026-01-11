/**
 * PharmAssist Professional - Home Screen
 * Production-ready landing screen
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Icon, Icons } from '../components/Icon';
import { Card } from '../components';
import { colors, typography, spacing, borderRadius, shadows } from '../styles';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  const features = [
    {
      icon: Icons.lightbulb,
      title: 'Clinical Analysis',
      description: 'Advanced AI-powered prescription interpretation',
    },
    {
      icon: Icons.restaurant,
      title: 'Dietary Guidance',
      description: 'Evidence-based nutritional recommendations',
    },
    {
      icon: Icons.notifications,
      title: 'Smart Reminders',
      description: 'Intelligent medication adherence tracking',
    },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Icon name={Icons.prescription} size={28} color={colors.primary} />
        </View>
        <View>
          <Text style={styles.brandName}>PharmAssist</Text>
          <Text style={styles.brandTagline}>PROFESSIONAL</Text>
        </View>
      </View>

      {/* Hero */}
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>
          Clinical-Grade{'\n'}Prescription Intelligence
        </Text>
        <Text style={styles.heroDescription}>
          Transform medical prescriptions into actionable health insights with AI-powered analysis
        </Text>

        <View style={styles.trustBadges}>
          <View style={styles.trustBadge}>
            <Icon name={Icons.checkCircle} size={16} color={colors.success} />
            <Text style={styles.trustText}>Medical Grade</Text>
          </View>
          <View style={styles.trustBadge}>
            <Icon name={Icons.checkCircle} size={16} color={colors.success} />
            <Text style={styles.trustText}>HIPAA Compliant</Text>
          </View>
        </View>
      </View>

      {/* Primary CTA */}
      <View style={styles.ctaSection}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate('Upload')}
          activeOpacity={0.9}
        >
          <Icon name={Icons.documentScanner} size={24} color={colors.white} />
          <View style={styles.buttonText}>
            <Text style={styles.buttonTitle}>Analyze Prescription</Text>
            <Text style={styles.buttonSubtitle}>Scan or upload document</Text>
          </View>
          <Icon name={Icons.arrowForward} size={20} color={colors.white} />
        </TouchableOpacity>
      </View>

      {/* Features */}
      <View style={styles.featuresSection}>
        <Text style={styles.sectionLabel}>CAPABILITIES</Text>
        <Text style={styles.sectionTitle}>Complete Care Management</Text>

        {features.map((feature, index) => (
          <View key={index} style={styles.featureCard}>
            <View style={styles.featureIconBox}>
              <Icon name={feature.icon} size={24} color={colors.primary} />
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>{feature.title}</Text>
              <Text style={styles.featureDescription}>{feature.description}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Stats */}
      <View style={styles.statsCard}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>98%</Text>
          <Text style={styles.statLabel}>Accuracy</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>24/7</Text>
          <Text style={styles.statLabel}>Available</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>3+</Text>
          <Text style={styles.statLabel}>Languages</Text>
        </View>
      </View>

      {/* Disclaimer */}
      <View style={styles.disclaimerSection}>
        <Card style={styles.disclaimerCard}>
          <View style={styles.disclaimerHeader}>
            <Icon name={Icons.info} size={20} color={colors.info} />
            <Text style={styles.disclaimerTitle}>Medical Disclaimer</Text>
          </View>
          <Text style={styles.disclaimerText}>
            This platform provides informational support for prescription understanding.
            It does not constitute medical advice. Always consult your physician or
            pharmacist for medical decisions.
          </Text>
        </Card>
      </View>

      <View style={styles.bottomSpacing} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  logoContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.primary50,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  brandName: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.primary,
  },
  brandTagline: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.gray600,
    letterSpacing: 1,
  },

  // Hero
  hero: {
    backgroundColor: colors.white,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  heroTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.gray900,
    lineHeight: 40,
    marginBottom: spacing.md,
  },
  heroDescription: {
    fontSize: 16,
    color: colors.gray600,
    lineHeight: 24,
    marginBottom: spacing.lg,
  },
  trustBadges: {
    flexDirection: 'row',
  },
  trustBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.gray50,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    marginRight: spacing.sm,
  },
  trustText: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.gray700,
    marginLeft: spacing.xs,
  },

  // CTA
  ctaSection: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.medium,
  },
  buttonText: {
    flex: 1,
    marginLeft: spacing.md,
  },
  buttonTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.white,
  },
  buttonSubtitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 2,
  },

  // Features
  featuresSection: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.xl,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.secondary,
    letterSpacing: 1,
    marginBottom: spacing.xs,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: colors.gray800,
    marginBottom: spacing.lg,
  },
  featureCard: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    marginBottom: spacing.md,
    borderLeftWidth: 3,
    borderLeftColor: colors.primary,
    ...shadows.small,
  },
  featureIconBox: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    backgroundColor: colors.primary50,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.gray800,
    marginBottom: spacing.xs,
  },
  featureDescription: {
    fontSize: 14,
    color: colors.gray600,
    lineHeight: 20,
  },

  // Stats
  statsCard: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    marginHorizontal: spacing.lg,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.xl,
    ...shadows.small,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.primary,
  },
  statLabel: {
    fontSize: 12,
    color: colors.gray600,
    marginTop: spacing.xs,
  },
  statDivider: {
    width: 1,
    backgroundColor: colors.divider,
  },

  // Disclaimer
  disclaimerSection: {
    paddingHorizontal: spacing.lg,
  },
  disclaimerCard: {
    backgroundColor: colors.infoLight,
    borderLeftWidth: 4,
    borderLeftColor: colors.info,
  },
  disclaimerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  disclaimerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.gray800,
    marginLeft: spacing.sm,
  },
  disclaimerText: {
    fontSize: 14,
    color: colors.gray600,
    lineHeight: 20,
  },

  bottomSpacing: {
    height: spacing.xl,
  },
});
