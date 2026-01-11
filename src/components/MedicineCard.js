import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Card } from './Card';
import { Icon, Icons } from './Icon';
import { colors, typography, spacing, borderRadius } from '../styles';

export const MedicineCard = ({ medicine, index }) => {
  return (
    <Card style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.numberBadge}>
          <Text style={styles.numberText}>{index + 1}</Text>
        </View>
        <View style={styles.headerText}>
          <Text style={styles.medicineName}>{medicine.name}</Text>
          {medicine.genericName && medicine.genericName !== medicine.name && (
            <Text style={styles.genericName}>({medicine.genericName})</Text>
          )}
        </View>
      </View>

      {/* Purpose */}
      {medicine.purpose && (
        <View style={styles.section}>
          <View style={styles.purposeBadge}>
            <Text style={styles.purposeText}>{medicine.purpose}</Text>
          </View>
        </View>
      )}

      {/* Dosage & Timing */}
      <View style={styles.detailsContainer}>
        {medicine.dosage && (
          <DetailRow icon={Icons.medication} label="Dosage" value={medicine.dosage} />
        )}
        {medicine.timing && (
          <DetailRow icon={Icons.schedule} label="When" value={medicine.timing} />
        )}
        {medicine.duration && (
          <DetailRow icon={Icons.schedule} label="Duration" value={medicine.duration} />
        )}
      </View>
    </Card>
  );
};

// Detail Row Component
const DetailRow = ({ icon, label, value }) => (
  <View style={styles.detailRow}>
    <View style={styles.detailIconContainer}>
      <Icon name={icon} size={20} color={colors.primary} />
    </View>
    <View style={styles.detailContent}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    marginBottom: spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  numberBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  numberText: {
    ...typography.h4,
    color: colors.white,
  },
  headerText: {
    flex: 1,
  },
  medicineName: {
    ...typography.h3,
    marginBottom: spacing.xs / 2,
  },
  genericName: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    fontStyle: 'italic',
  },
  section: {
    marginBottom: spacing.sm,
  },
  purposeBadge: {
    backgroundColor: colors.infoLight,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
    borderLeftWidth: 3,
    borderLeftColor: colors.info,
  },
  purposeText: {
    ...typography.body,
    color: colors.textPrimary,
  },
  detailsContainer: {
    marginTop: spacing.sm,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  detailIconContainer: {
    width: 28,
    marginRight: spacing.sm,
    alignItems: 'center',
  },
  detailContent: {
    flex: 1,
  },
  detailLabel: {
    ...typography.caption,
    marginBottom: spacing.xs / 2,
  },
  detailValue: {
    ...typography.bodyBold,
  },
});
