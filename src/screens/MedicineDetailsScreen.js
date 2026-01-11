/**
 * PharmAssist Professional - Medicine Details Screen
 * Individual medicine information with swipeable cards
 */

import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Icon, Icons } from '../components/Icon';
import { Card } from '../components';
import { colors, typography, spacing, borderRadius, shadows } from '../styles';

const { width } = Dimensions.get('window');

export default function MedicineDetailsScreen({ route, navigation }) {
  const { medicines, language = 'English' } = route.params;
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef(null);

  const handleSetReminder = (medicine) => {
    Alert.alert(
      'Set Reminder',
      `Would you like to set medication reminders for ${medicine.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Set Reminder',
          onPress: () => navigation.navigate('Profile', { screen: 'Reminders' }),
        },
      ]
    );
  };

  const handleNext = () => {
    if (currentIndex < medicines.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      scrollViewRef.current?.scrollTo({
        x: nextIndex * width,
        animated: true,
      });
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      const prevIndex = currentIndex - 1;
      setCurrentIndex(prevIndex);
      scrollViewRef.current?.scrollTo({
        x: prevIndex * width,
        animated: true,
      });
    }
  };

  return (
    <View style={styles.container}>
      {/* Progress Indicator */}
      <View style={styles.progressBar}>
        <View style={styles.progressInfo}>
          <Text style={styles.progressText}>
            Medicine {currentIndex + 1} of {medicines.length}
          </Text>
        </View>
        <View style={styles.progressDots}>
          {medicines.map((_, index) => (
            <View
              key={index}
              style={[
                styles.progressDot,
                index === currentIndex && styles.progressDotActive,
              ]}
            />
          ))}
        </View>
      </View>

      {/* Swipeable Medicine Cards */}
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(event) => {
          const newIndex = Math.round(
            event.nativeEvent.contentOffset.x / width
          );
          setCurrentIndex(newIndex);
        }}
        scrollEventThrottle={16}
      >
        {medicines.map((medicine, index) => (
          <View key={index} style={styles.medicineContainer}>
            <ScrollView
              style={styles.scrollView}
              contentContainerStyle={styles.contentContainer}
              showsVerticalScrollIndicator={false}
            >
              {/* Medicine Header */}
              <Card style={styles.headerCard}>
                <View style={styles.medicineHeader}>
                  <View style={styles.medicineNumberBadge}>
                    <Text style={styles.medicineNumber}>{index + 1}</Text>
                  </View>
                  <View style={styles.medicineHeaderText}>
                    <Text style={styles.medicineName}>{medicine.name}</Text>
                    {medicine.genericName &&
                      medicine.genericName !== medicine.name && (
                        <Text style={styles.genericName}>
                          ({medicine.genericName})
                        </Text>
                      )}
                  </View>
                </View>

                {medicine.purpose && (
                  <View style={styles.purposeSection}>
                    <View style={styles.purposeBadge}>
                      <Icon name={Icons.lightbulb} size={16} color={colors.info} />
                      <Text style={styles.purposeLabel}>Purpose:</Text>
                    </View>
                    <Text style={styles.purposeText}>{medicine.purpose}</Text>
                  </View>
                )}
              </Card>

              {/* Dosage Information */}
              {medicine.dosage && (
                <Card>
                  <View style={styles.sectionHeader}>
                    <Icon name={Icons.medication} size={20} color={colors.primary} />
                    <Text style={styles.sectionTitle}>Dosage</Text>
                  </View>
                  <Text style={styles.detailValue}>{medicine.dosage}</Text>
                </Card>
              )}

              {/* Timing */}
              {medicine.timing && (
                <Card>
                  <View style={styles.sectionHeader}>
                    <Icon name={Icons.schedule} size={20} color={colors.primary} />
                    <Text style={styles.sectionTitle}>When to Take</Text>
                  </View>
                  <Text style={styles.detailValue}>{medicine.timing}</Text>
                </Card>
              )}

              {/* Duration */}
              {medicine.duration && (
                <Card>
                  <View style={styles.sectionHeader}>
                    <Icon name={Icons.schedule} size={20} color={colors.primary} />
                    <Text style={styles.sectionTitle}>Duration</Text>
                  </View>
                  <Text style={styles.detailValue}>{medicine.duration}</Text>
                </Card>
              )}

              {/* Set Reminder Button */}
              <TouchableOpacity
                style={styles.reminderButton}
                onPress={() => handleSetReminder(medicine)}
                activeOpacity={0.9}
              >
                <Icon name={Icons.notifications} size={20} color={colors.white} />
                <Text style={styles.reminderButtonText}>Set Medication Reminder</Text>
              </TouchableOpacity>

              <View style={styles.bottomSpacing} />
            </ScrollView>
          </View>
        ))}
      </ScrollView>

      {/* Navigation Buttons */}
      {medicines.length > 1 && (
        <View style={styles.navigationBar}>
          <TouchableOpacity
            onPress={handlePrevious}
            style={[
              styles.navButton,
              currentIndex === 0 && styles.navButtonDisabled,
            ]}
            disabled={currentIndex === 0}
            activeOpacity={0.7}
          >
            <Icon
              name={Icons.arrowBack}
              size={20}
              color={currentIndex === 0 ? colors.gray300 : colors.primary}
            />
            <Text
              style={[
                styles.navButtonText,
                currentIndex === 0 && styles.navButtonTextDisabled,
              ]}
            >
              Previous
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleNext}
            style={[
              styles.navButton,
              currentIndex === medicines.length - 1 && styles.navButtonDisabled,
            ]}
            disabled={currentIndex === medicines.length - 1}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.navButtonText,
                currentIndex === medicines.length - 1 &&
                  styles.navButtonTextDisabled,
              ]}
            >
              Next
            </Text>
            <Icon
              name={Icons.arrowForward}
              size={20}
              color={
                currentIndex === medicines.length - 1
                  ? colors.gray300
                  : colors.primary
              }
            />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  // Progress
  progressBar: {
    backgroundColor: colors.white,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  progressInfo: {
    marginBottom: spacing.sm,
  },
  progressText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.gray600,
    textAlign: 'center',
  },
  progressDots: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.gray200,
    marginHorizontal: 4,
  },
  progressDotActive: {
    backgroundColor: colors.primary,
    width: 24,
  },

  // Medicine Container
  medicineContainer: {
    width: width,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: spacing.lg,
  },

  // Medicine Header
  headerCard: {
    marginBottom: spacing.md,
  },
  medicineHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  medicineNumberBadge: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  medicineNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.white,
  },
  medicineHeaderText: {
    flex: 1,
  },
  medicineName: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.gray900,
    marginBottom: 4,
  },
  genericName: {
    fontSize: 14,
    color: colors.gray600,
    fontStyle: 'italic',
  },

  // Purpose
  purposeSection: {
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  purposeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  purposeLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.gray600,
    marginLeft: spacing.xs,
  },
  purposeText: {
    fontSize: 15,
    color: colors.gray800,
    lineHeight: 22,
  },

  // Sections
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.gray700,
    marginLeft: spacing.sm,
  },
  detailValue: {
    fontSize: 16,
    color: colors.gray900,
    lineHeight: 24,
  },

  // Reminder Button
  reminderButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.secondary,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    marginTop: spacing.md,
    ...shadows.medium,
  },
  reminderButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.white,
    marginLeft: spacing.sm,
  },

  // Navigation
  navigationBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    ...shadows.medium,
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  navButtonDisabled: {
    opacity: 0.4,
  },
  navButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.primary,
    marginHorizontal: spacing.xs,
  },
  navButtonTextDisabled: {
    color: colors.gray300,
  },

  bottomSpacing: {
    height: spacing.xl,
  },
});
