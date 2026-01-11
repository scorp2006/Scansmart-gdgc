/**
 * PharmAssist Professional - Medication Reminders Screen
 * Manage medication reminders with toggle switches
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { Icon, Icons } from '../components/Icon';
import { Card } from '../components';
import { colors, typography, spacing, borderRadius, shadows } from '../styles';

// Mock reminder data
const MOCK_REMINDERS = [
  {
    id: 'R001',
    medicineName: 'Amoxicillin 500mg',
    time: '08:00 AM',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    enabled: true,
    notes: 'Take with food',
  },
  {
    id: 'R002',
    medicineName: 'Metformin 850mg',
    time: '12:00 PM',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    enabled: true,
    notes: 'Before lunch',
  },
  {
    id: 'R003',
    medicineName: 'Lisinopril 10mg',
    time: '08:00 PM',
    days: ['Mon', 'Wed', 'Fri'],
    enabled: false,
    notes: 'Blood pressure medication',
  },
  {
    id: 'R004',
    medicineName: 'Vitamin D3',
    time: '09:00 AM',
    days: ['Sun'],
    enabled: true,
    notes: 'Weekly supplement',
  },
];

export default function RemindersScreen({ navigation }) {
  const [reminders, setReminders] = useState(MOCK_REMINDERS);

  const handleToggleReminder = (id) => {
    setReminders((prevReminders) =>
      prevReminders.map((reminder) =>
        reminder.id === id
          ? { ...reminder, enabled: !reminder.enabled }
          : reminder
      )
    );
  };

  const handleDeleteReminder = (id, medicineName) => {
    Alert.alert(
      'Delete Reminder',
      `Are you sure you want to delete the reminder for ${medicineName}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setReminders((prevReminders) =>
              prevReminders.filter((reminder) => reminder.id !== id)
            );
          },
        },
      ]
    );
  };

  const handleAddReminder = () => {
    Alert.alert(
      'Add Reminder',
      'Reminder creation feature coming soon! This will allow you to set custom medication reminders.',
      [{ text: 'OK' }]
    );
  };

  const handleEditReminder = (reminder) => {
    Alert.alert(
      'Edit Reminder',
      `Edit reminder for ${reminder.medicineName}`,
      [{ text: 'OK' }]
    );
  };

  const renderDaysBadge = (days) => {
    if (days.length === 7) {
      return (
        <View style={styles.daysBadge}>
          <Text style={styles.daysBadgeText}>Every day</Text>
        </View>
      );
    }

    return (
      <View style={styles.daysContainer}>
        {days.map((day) => (
          <View key={day} style={styles.dayChip}>
            <Text style={styles.dayChipText}>{day}</Text>
          </View>
        ))}
      </View>
    );
  };

  const renderReminderCard = (reminder) => (
    <Card key={reminder.id} style={styles.reminderCard}>
      <View style={styles.reminderHeader}>
        <View style={styles.reminderIconContainer}>
          <Icon
            name={Icons.notifications}
            size={24}
            color={reminder.enabled ? colors.primary : colors.gray400}
          />
        </View>
        <View style={styles.reminderInfo}>
          <Text
            style={[
              styles.medicineName,
              !reminder.enabled && styles.medicineNameDisabled,
            ]}
          >
            {reminder.medicineName}
          </Text>
          <View style={styles.timeContainer}>
            <Icon
              name={Icons.schedule}
              size={16}
              color={reminder.enabled ? colors.gray600 : colors.gray400}
            />
            <Text
              style={[
                styles.timeText,
                !reminder.enabled && styles.timeTextDisabled,
              ]}
            >
              {reminder.time}
            </Text>
          </View>
        </View>
        <Switch
          value={reminder.enabled}
          onValueChange={() => handleToggleReminder(reminder.id)}
          trackColor={{ false: colors.gray300, true: colors.primary }}
          thumbColor={colors.white}
        />
      </View>

      <View style={styles.reminderDetails}>
        {renderDaysBadge(reminder.days)}

        {reminder.notes && (
          <View style={styles.notesContainer}>
            <Icon name={Icons.info} size={14} color={colors.gray500} />
            <Text style={styles.notesText}>{reminder.notes}</Text>
          </View>
        )}
      </View>

      <View style={styles.reminderActions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => handleEditReminder(reminder)}
          activeOpacity={0.7}
        >
          <Icon name="edit" size={16} color={colors.primary} />
          <Text style={styles.actionButtonText}>Edit</Text>
        </TouchableOpacity>

        <View style={styles.actionDivider} />

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => handleDeleteReminder(reminder.id, reminder.medicineName)}
          activeOpacity={0.7}
        >
          <Icon name="delete" size={16} color={colors.error} />
          <Text style={[styles.actionButtonText, { color: colors.error }]}>
            Delete
          </Text>
        </TouchableOpacity>
      </View>
    </Card>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <View style={styles.emptyIconContainer}>
        <Icon name={Icons.notifications} size={64} color={colors.gray300} />
      </View>
      <Text style={styles.emptyTitle}>No Medication Reminders</Text>
      <Text style={styles.emptySubtitle}>
        Set up reminders to never miss your medications
      </Text>
      <TouchableOpacity
        style={styles.addButtonLarge}
        onPress={handleAddReminder}
        activeOpacity={0.9}
      >
        <Icon name="add" size={20} color={colors.white} />
        <Text style={styles.addButtonLargeText}>Create Your First Reminder</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      {reminders.length > 0 ? (
        <>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Medication Reminders</Text>
            <Text style={styles.headerSubtitle}>
              {reminders.filter((r) => r.enabled).length} active reminders
            </Text>
          </View>

          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.contentContainer}
            showsVerticalScrollIndicator={false}
          >
            {reminders.map((reminder) => renderReminderCard(reminder))}

            <View style={styles.bottomSpacing} />
          </ScrollView>

          {/* Add Button */}
          <View style={styles.fabContainer}>
            <TouchableOpacity
              style={styles.fab}
              onPress={handleAddReminder}
              activeOpacity={0.9}
            >
              <Icon name="add" size={28} color={colors.white} />
            </TouchableOpacity>
          </View>
        </>
      ) : (
        renderEmptyState()
      )}
    </View>
  );
}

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
  headerTitle: {
    ...typography.h2,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    ...typography.bodySmall,
    color: colors.gray600,
  },

  // Content
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: spacing.lg,
  },

  // Reminder Card
  reminderCard: {
    marginBottom: spacing.md,
  },
  reminderHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  reminderIconContainer: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    backgroundColor: colors.primary50,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  reminderInfo: {
    flex: 1,
  },
  medicineName: {
    ...typography.h5,
    marginBottom: spacing.xs,
  },
  medicineNameDisabled: {
    color: colors.gray400,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeText: {
    fontSize: 14,
    color: colors.gray600,
    marginLeft: spacing.xs,
    fontWeight: '500',
  },
  timeTextDisabled: {
    color: colors.gray400,
  },

  // Reminder Details
  reminderDetails: {
    marginBottom: spacing.md,
  },
  daysContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginBottom: spacing.sm,
  },
  dayChip: {
    backgroundColor: colors.primary50,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  dayChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primary,
  },
  daysBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.success + '15',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.md,
    marginBottom: spacing.sm,
  },
  daysBadgeText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.success,
  },
  notesContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.gray50,
    padding: spacing.sm,
    borderRadius: borderRadius.sm,
  },
  notesText: {
    fontSize: 13,
    color: colors.gray600,
    marginLeft: spacing.xs,
    flex: 1,
    fontStyle: 'italic',
  },

  // Actions
  reminderActions: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    marginTop: spacing.md,
    paddingTop: spacing.md,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xs,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.primary,
    marginLeft: spacing.xs,
  },
  actionDivider: {
    width: 1,
    backgroundColor: colors.divider,
  },

  // Empty State
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  emptyIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.gray50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  emptyTitle: {
    ...typography.h3,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  emptySubtitle: {
    ...typography.body,
    color: colors.gray600,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  addButtonLarge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    ...shadows.medium,
  },
  addButtonLargeText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.white,
    marginLeft: spacing.sm,
  },

  // FAB
  fabContainer: {
    position: 'absolute',
    right: spacing.lg,
    bottom: spacing.lg,
  },
  fab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...shadows.large,
  },

  bottomSpacing: {
    height: 80,
  },
});
