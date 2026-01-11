/**
 * PharmAssist Professional - History Screen
 * List of saved prescriptions with search functionality
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { Icon, Icons } from '../components/Icon';
import { Card } from '../components';
import { colors, typography, spacing, borderRadius, shadows } from '../styles';

// Mock data for demonstration
const MOCK_HISTORY = [
  {
    scanId: 'SCAN001',
    date: '2026-01-10',
    medicineCount: 3,
    doctorName: 'Dr. Smith',
    notes: 'Regular checkup prescription',
  },
  {
    scanId: 'SCAN002',
    date: '2026-01-08',
    medicineCount: 2,
    doctorName: 'Dr. Johnson',
    notes: 'Follow-up consultation',
  },
  {
    scanId: 'SCAN003',
    date: '2026-01-05',
    medicineCount: 4,
    doctorName: 'Dr. Williams',
    notes: 'Seasonal allergies treatment',
  },
  {
    scanId: 'SCAN004',
    date: '2026-01-01',
    medicineCount: 1,
    doctorName: 'Dr. Brown',
    notes: 'Pain management',
  },
];

export default function HistoryScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [historyData] = useState(MOCK_HISTORY);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };

  const getTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  const handlePrescriptionPress = (item) => {
    navigation.navigate('ResultsOverview', { scanId: item.scanId });
  };

  const filteredHistory = historyData.filter(
    (item) =>
      item.doctorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.notes.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.scanId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <View style={styles.emptyIconContainer}>
        <Icon name={Icons.prescription} size={64} color={colors.gray300} />
      </View>
      <Text style={styles.emptyTitle}>No Prescription History</Text>
      <Text style={styles.emptySubtitle}>
        Your scanned prescriptions will appear here
      </Text>
      <TouchableOpacity
        style={styles.scanButton}
        onPress={() => navigation.navigate('Upload')}
        activeOpacity={0.9}
      >
        <Icon name={Icons.cameraAlt} size={20} color={colors.white} />
        <Text style={styles.scanButtonText}>Scan Your First Prescription</Text>
      </TouchableOpacity>
    </View>
  );

  const renderHistoryItem = (item) => (
    <TouchableOpacity
      key={item.scanId}
      activeOpacity={0.7}
      onPress={() => handlePrescriptionPress(item)}
    >
      <Card style={styles.historyCard}>
        <View style={styles.historyHeader}>
          <View style={styles.historyIconContainer}>
            <Icon name={Icons.prescription} size={24} color={colors.primary} />
          </View>
          <View style={styles.historyInfo}>
            <Text style={styles.historyDate}>{formatDate(item.date)}</Text>
            <Text style={styles.historyTimeAgo}>{getTimeAgo(item.date)}</Text>
          </View>
          <Icon name={Icons.arrowForward} size={20} color={colors.gray400} />
        </View>

        <View style={styles.historyDetails}>
          <View style={styles.detailRow}>
            <Icon name={Icons.medicalServices} size={16} color={colors.gray500} />
            <Text style={styles.detailText}>{item.doctorName}</Text>
          </View>

          <View style={styles.detailRow}>
            <Icon name={Icons.medication} size={16} color={colors.gray500} />
            <Text style={styles.detailText}>
              {item.medicineCount} {item.medicineCount === 1 ? 'medicine' : 'medicines'}
            </Text>
          </View>

          {item.notes && (
            <Text style={styles.notesText} numberOfLines={2}>
              {item.notes}
            </Text>
          )}
        </View>

        <View style={styles.scanIdBadge}>
          <Text style={styles.scanIdText}>{item.scanId}</Text>
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerSubtitle}>
          View and manage your saved prescriptions
        </Text>
      </View>

      {historyData.length > 0 && (
        <>
          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <View style={styles.searchBar}>
              <Icon name="search" size={20} color={colors.gray400} />
              <TextInput
                style={styles.searchInput}
                placeholder="Search prescriptions..."
                placeholderTextColor={colors.gray400}
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
              {searchQuery.length > 0 && (
                <TouchableOpacity onPress={() => setSearchQuery('')}>
                  <Icon name={Icons.close} size={20} color={colors.gray400} />
                </TouchableOpacity>
              )}
            </View>
          </View>

          {/* History List */}
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.contentContainer}
            showsVerticalScrollIndicator={false}
          >
            {filteredHistory.length > 0 ? (
              <>
                {filteredHistory.map((item) => renderHistoryItem(item))}
                <View style={styles.bottomSpacing} />
              </>
            ) : (
              <View style={styles.noResultsContainer}>
                <Icon name="search" size={48} color={colors.gray300} />
                <Text style={styles.noResultsText}>No matching prescriptions</Text>
                <Text style={styles.noResultsSubtext}>
                  Try a different search term
                </Text>
              </View>
            )}
          </ScrollView>
        </>
      )}

      {historyData.length === 0 && renderEmptyState()}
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
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  headerSubtitle: {
    fontSize: 14,
    color: colors.gray600,
  },

  // Search
  searchContainer: {
    backgroundColor: colors.white,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.gray50,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    height: 44,
    borderWidth: 1,
    borderColor: colors.gray200,
  },
  searchInput: {
    flex: 1,
    marginLeft: spacing.sm,
    fontSize: 15,
    color: colors.gray900,
  },

  // Content
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: spacing.lg,
  },

  // History Card
  historyCard: {
    marginBottom: spacing.md,
    position: 'relative',
  },
  historyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  historyIconContainer: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    backgroundColor: colors.primary50,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  historyInfo: {
    flex: 1,
  },
  historyDate: {
    ...typography.h5,
    marginBottom: 2,
  },
  historyTimeAgo: {
    fontSize: 13,
    color: colors.gray500,
  },

  // Details
  historyDetails: {
    gap: spacing.sm,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    fontSize: 14,
    color: colors.gray700,
    marginLeft: spacing.sm,
  },
  notesText: {
    fontSize: 14,
    color: colors.gray600,
    fontStyle: 'italic',
    marginTop: spacing.xs,
    lineHeight: 20,
  },

  // Badge
  scanIdBadge: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    backgroundColor: colors.gray100,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.sm,
  },
  scanIdText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.gray600,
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
  scanButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    ...shadows.medium,
  },
  scanButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.white,
    marginLeft: spacing.sm,
  },

  // No Results
  noResultsContainer: {
    alignItems: 'center',
    paddingVertical: spacing.xxl,
  },
  noResultsText: {
    ...typography.h4,
    marginTop: spacing.md,
    marginBottom: spacing.xs,
  },
  noResultsSubtext: {
    ...typography.bodySmall,
    color: colors.gray500,
  },

  bottomSpacing: {
    height: spacing.xl,
  },
});
