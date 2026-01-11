/**
 * PharmAssist Professional - Dashboard Screen
 * Main landing screen with overview and quick actions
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

export default function DashboardScreen({ navigation }) {
  // Mock data - will be replaced with actual data from backend
  const recentScans = [
    {
      id: 1,
      date: '2026-01-10',
      medicineCount: 3,
      thumbnail: null,
    },
    {
      id: 2,
      date: '2026-01-08',
      medicineCount: 2,
      thumbnail: null,
    },
  ];

  const upcomingReminders = [
    { id: 1, medicine: 'Amoxicillin', time: '08:00 AM', taken: false },
    { id: 2, medicine: 'Vitamin D3', time: '02:00 PM', taken: true },
  ];

  const stats = {
    totalScans: 12,
    activeMedicines: 5,
    adherenceRate: 94,
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Good Morning</Text>
          <Text style={styles.brandName}>PharmAssist Professional</Text>
        </View>
      </View>

      {/* Quick Stats */}
      <View style={styles.statsContainer}>
        <StatCard
          icon={Icons.documentScanner}
          value={stats.totalScans}
          label="Total Scans"
          color={colors.primary}
        />
        <StatCard
          icon={Icons.medication}
          value={stats.activeMedicines}
          label="Active Meds"
          color={colors.secondary}
        />
        <StatCard
          icon={Icons.checkCircle}
          value={`${stats.adherenceRate}%`}
          label="Adherence"
          color={colors.success}
        />
      </View>

      {/* Quick Action */}
      <View style={styles.section}>
        <TouchableOpacity
          style={styles.scanButton}
          onPress={() => navigation.navigate('Scan')}
          activeOpacity={0.9}
        >
          <View style={styles.scanButtonContent}>
            <View style={styles.scanIconBox}>
              <Icon name={Icons.documentScanner} size={32} color={colors.white} />
            </View>
            <View style={styles.scanText}>
              <Text style={styles.scanTitle}>Scan New Prescription</Text>
              <Text style={styles.scanSubtitle}>
                Upload or capture a prescription image
              </Text>
            </View>
            <Icon name={Icons.arrowForward} size={24} color={colors.white} />
          </View>
        </TouchableOpacity>
      </View>

      {/* Upcoming Reminders */}
      {upcomingReminders.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <Icon name={Icons.notifications} size={20} color={colors.primary} />
              <Text style={styles.sectionTitle}>Today's Medications</Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('Profile', { screen: 'Reminders' })}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>

          {upcomingReminders.map((reminder) => (
            <ReminderCard key={reminder.id} reminder={reminder} />
          ))}
        </View>
      )}

      {/* Recent Scans */}
      {recentScans.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleRow}>
              <Icon name={Icons.prescription} size={20} color={colors.primary} />
              <Text style={styles.sectionTitle}>Recent Scans</Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate('History')}>
              <Text style={styles.seeAll}>View All</Text>
            </TouchableOpacity>
          </View>

          {recentScans.map((scan) => (
            <ScanCard key={scan.id} scan={scan} navigation={navigation} />
          ))}
        </View>
      )}

      {/* Empty State */}
      {recentScans.length === 0 && (
        <View style={styles.emptyState}>
          <Icon name={Icons.prescription} size={64} color={colors.gray300} />
          <Text style={styles.emptyTitle}>No prescriptions yet</Text>
          <Text style={styles.emptyText}>
            Start by scanning your first prescription
          </Text>
        </View>
      )}

      <View style={styles.bottomSpacing} />
    </ScrollView>
  );
}

// Stat Card Component
const StatCard = ({ icon, value, label, color }) => (
  <View style={styles.statCard}>
    <View style={[styles.statIconBox, { backgroundColor: color + '15' }]}>
      <Icon name={icon} size={24} color={color} />
    </View>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

// Reminder Card Component
const ReminderCard = ({ reminder }) => (
  <Card style={styles.reminderCard}>
    <View style={styles.reminderContent}>
      <View style={[styles.reminderDot, reminder.taken && styles.reminderDotTaken]} />
      <View style={styles.reminderInfo}>
        <Text style={styles.reminderMedicine}>{reminder.medicine}</Text>
        <Text style={styles.reminderTime}>{reminder.time}</Text>
      </View>
      {reminder.taken && (
        <Icon name={Icons.checkCircle} size={20} color={colors.success} />
      )}
    </View>
  </Card>
);

// Scan Card Component
const ScanCard = ({ scan, navigation }) => (
  <TouchableOpacity
    onPress={() =>
      navigation.navigate('History', {
        screen: 'ResultsOverview',
        params: { scanId: scan.id },
      })
    }
    activeOpacity={0.7}
  >
    <Card style={styles.scanCard}>
      <View style={styles.scanCardContent}>
        <View style={styles.scanIconBox}>
          <Icon name={Icons.documentScanner} size={24} color={colors.primary} />
        </View>
        <View style={styles.scanInfo}>
          <Text style={styles.scanDate}>
            Scanned on {new Date(scan.date).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </Text>
          <Text style={styles.scanDetail}>
            {scan.medicineCount} medicine{scan.medicineCount !== 1 ? 's' : ''}
          </Text>
        </View>
        <Icon name={Icons.arrowForward} size={20} color={colors.gray400} />
      </View>
    </Card>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  // Header
  header: {
    backgroundColor: colors.white,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  greeting: {
    fontSize: 13,
    color: colors.gray500,
    marginBottom: 4,
    fontWeight: '500',
  },
  brandName: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.gray900,
  },

  // Stats
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
    backgroundColor: colors.white,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
  },
  statIconBox: {
    width: 52,
    height: 52,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.gray900,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: colors.gray600,
    fontWeight: '500',
  },

  // Sections
  section: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.gray900,
    marginLeft: spacing.sm,
  },
  seeAll: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primary,
  },

  // Scan Button
  scanButton: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.lg,
    ...shadows.medium,
  },
  scanButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
  },
  scanIconBox: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.md,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  scanText: {
    flex: 1,
  },
  scanTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.white,
    marginBottom: 4,
  },
  scanSubtitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.8)',
  },

  // Reminder Card
  reminderCard: {
    marginBottom: spacing.md,
  },
  reminderContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reminderDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.warning,
    marginRight: spacing.md,
  },
  reminderDotTaken: {
    backgroundColor: colors.success,
  },
  reminderInfo: {
    flex: 1,
  },
  reminderMedicine: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.gray900,
    marginBottom: 2,
  },
  reminderTime: {
    fontSize: 14,
    color: colors.gray600,
  },

  // Scan Card
  scanCard: {
    marginBottom: spacing.md,
  },
  scanCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scanIconBox: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    backgroundColor: colors.primary50,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  scanInfo: {
    flex: 1,
  },
  scanDate: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.gray900,
    marginBottom: 2,
  },
  scanDetail: {
    fontSize: 13,
    color: colors.gray600,
  },

  // Empty State
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing.xxl * 2,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.gray700,
    marginTop: spacing.lg,
    marginBottom: spacing.xs,
  },
  emptyText: {
    fontSize: 14,
    color: colors.gray500,
  },

  bottomSpacing: {
    height: spacing.xl,
  },
});
