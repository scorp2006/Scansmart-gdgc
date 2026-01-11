import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from './Card';
import { Icon, Icons } from './Icon';
import { colors, typography, spacing, borderRadius } from '../styles';

export const NutritionInfo = ({ nutrition }) => {
  if (!nutrition) return null;

  return (
    <Card>
      <View style={styles.titleHeader}>
        <Icon name={Icons.restaurant} size={24} color={colors.primary} />
        <Text style={styles.title}>Nutrition Guidance</Text>
      </View>

      {/* Recommended Foods */}
      {nutrition.recommended && nutrition.recommended.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionTitleHeader}>
            <Icon name={Icons.checkCircle} size={20} color={colors.success} />
            <Text style={styles.sectionTitle}>Foods to Eat</Text>
          </View>
          <View style={styles.successBox}>
            {nutrition.recommended.map((item, index) => (
              <ListItem key={index} text={item} type="success" />
            ))}
          </View>
        </View>
      )}

      {/* Foods to Avoid */}
      {nutrition.avoid && nutrition.avoid.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionTitleHeader}>
            <Icon name={Icons.block} size={20} color={colors.error} />
            <Text style={styles.sectionTitle}>Foods to Avoid</Text>
          </View>
          <View style={styles.warningBox}>
            {nutrition.avoid.map((item, index) => (
              <ListItem key={index} text={item} type="warning" />
            ))}
          </View>
        </View>
      )}

      {/* Tips */}
      {nutrition.tips && nutrition.tips.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionTitleHeader}>
            <Icon name={Icons.lightbulb} size={20} color={colors.secondary} />
            <Text style={styles.sectionTitle}>Tips</Text>
          </View>
          {nutrition.tips.map((tip, index) => (
            <View key={index} style={styles.tipItem}>
              <Text style={styles.tipBullet}>•</Text>
              <Text style={styles.tipText}>{tip}</Text>
            </View>
          ))}
        </View>
      )}
    </Card>
  );
};

// List Item Component
const ListItem = ({ text, type }) => {
  const isSuccess = type === 'success';

  return (
    <View style={styles.listItem}>
      <View
        style={[
          styles.listBullet,
          isSuccess ? styles.successBullet : styles.warningBullet,
        ]}
      />
      <Text style={styles.listText}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  titleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  title: {
    ...typography.h3,
    marginLeft: spacing.sm,
  },
  section: {
    marginBottom: spacing.md,
  },
  sectionTitleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    ...typography.h4,
    marginLeft: spacing.sm,
  },
  successBox: {
    backgroundColor: colors.successLight,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    borderLeftWidth: 3,
    borderLeftColor: colors.success,
  },
  warningBox: {
    backgroundColor: colors.errorLight,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    borderLeftWidth: 3,
    borderLeftColor: colors.error,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  listBullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 7,
    marginRight: spacing.sm,
  },
  successBullet: {
    backgroundColor: colors.success,
  },
  warningBullet: {
    backgroundColor: colors.error,
  },
  listText: {
    ...typography.body,
    flex: 1,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  tipBullet: {
    ...typography.h4,
    color: colors.textSecondary,
    marginRight: spacing.sm,
    width: 16,
  },
  tipText: {
    ...typography.body,
    flex: 1,
  },
});
