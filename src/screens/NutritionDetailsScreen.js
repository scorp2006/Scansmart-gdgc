/**
 * PharmAssist Professional - Nutrition Details Screen
 * Full nutrition guidance with professional card-based layout
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Icon, Icons } from '../components/Icon';
import { Card } from '../components';
import { colors, typography, spacing, borderRadius, shadows } from '../styles';

export default function NutritionDetailsScreen({ route, navigation }) {
  const { nutrition, language = 'English' } = route.params;

  const renderSection = (title, items, iconName, iconColor) => {
    if (!items || items.length === 0) return null;

    return (
      <Card style={styles.section}>
        <View style={styles.sectionHeader}>
          <View style={[styles.iconContainer, { backgroundColor: iconColor + '15' }]}>
            <Icon name={iconName} size={24} color={iconColor} />
          </View>
          <Text style={styles.sectionTitle}>{title}</Text>
        </View>

        <View style={styles.itemsList}>
          {items.map((item, index) => (
            <View key={index} style={styles.itemRow}>
              <View style={styles.bulletPoint}>
                <View style={[styles.bulletDot, { backgroundColor: iconColor }]} />
              </View>
              <Text style={styles.itemText}>{item}</Text>
            </View>
          ))}
        </View>
      </Card>
    );
  };

  const renderTipsSection = () => {
    if (!nutrition.tips || nutrition.tips.length === 0) return null;

    return (
      <Card style={styles.section}>
        <View style={styles.sectionHeader}>
          <View style={[styles.iconContainer, { backgroundColor: colors.info + '15' }]}>
            <Icon name={Icons.lightbulb} size={24} color={colors.info} />
          </View>
          <Text style={styles.sectionTitle}>Dietary Tips</Text>
        </View>

        <View style={styles.tipsList}>
          {nutrition.tips.map((tip, index) => (
            <View key={index} style={styles.tipCard}>
              <View style={styles.tipNumber}>
                <Text style={styles.tipNumberText}>{index + 1}</Text>
              </View>
              <Text style={styles.tipText}>{tip}</Text>
            </View>
          ))}
        </View>
      </Card>
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Card */}
        <Card style={styles.headerCard}>
          <View style={styles.headerContent}>
            <View style={styles.headerIconContainer}>
              <Icon name={Icons.restaurant} size={32} color={colors.nutrition} />
            </View>
            <View style={styles.headerText}>
              <Text style={styles.headerTitle}>Nutrition Guidance</Text>
              <Text style={styles.headerSubtitle}>
                Follow these dietary recommendations for better health outcomes
              </Text>
            </View>
          </View>
        </Card>

        {/* Recommended Foods */}
        {renderSection(
          'Recommended Foods',
          nutrition.recommendedFoods,
          Icons.checkCircle,
          colors.success
        )}

        {/* Foods to Avoid */}
        {renderSection(
          'Foods to Avoid',
          nutrition.avoidFoods,
          Icons.block,
          colors.error
        )}

        {/* Dietary Tips */}
        {renderTipsSection()}

        {/* Medical Disclaimer */}
        <View style={styles.disclaimerCard}>
          <View style={styles.disclaimerHeader}>
            <Icon name={Icons.info} size={16} color={colors.gray500} />
            <Text style={styles.disclaimerTitle}>Important Note</Text>
          </View>
          <Text style={styles.disclaimerText}>
            This nutrition guidance is general in nature. Please consult with your doctor
            or a registered dietitian for personalized dietary advice based on your specific
            health conditions and medications.
          </Text>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: spacing.lg,
  },

  // Header
  headerCard: {
    marginBottom: spacing.lg,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIconContainer: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.xl,
    backgroundColor: colors.nutrition + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  headerText: {
    flex: 1,
  },
  headerTitle: {
    ...typography.h3,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    ...typography.bodySmall,
    color: colors.gray600,
  },

  // Sections
  section: {
    marginBottom: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  sectionTitle: {
    ...typography.h4,
    flex: 1,
  },

  // Items List
  itemsList: {
    gap: spacing.md,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  bulletPoint: {
    paddingTop: 6,
    marginRight: spacing.md,
  },
  bulletDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  itemText: {
    ...typography.body,
    flex: 1,
    color: colors.gray800,
  },

  // Tips
  tipsList: {
    gap: spacing.md,
  },
  tipCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.infoLight,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderLeftWidth: 3,
    borderLeftColor: colors.info,
  },
  tipNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.info,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  tipNumberText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.white,
  },
  tipText: {
    ...typography.body,
    flex: 1,
    color: colors.gray800,
  },

  // Disclaimer
  disclaimerCard: {
    backgroundColor: colors.gray50,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.gray200,
    marginTop: spacing.md,
  },
  disclaimerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  disclaimerTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.gray600,
    marginLeft: spacing.xs,
  },
  disclaimerText: {
    ...typography.caption,
    fontStyle: 'italic',
    color: colors.gray600,
    lineHeight: 18,
  },

  bottomSpacing: {
    height: spacing.xl,
  },
});
