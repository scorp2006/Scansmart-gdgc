/**
 * PharmAssist Professional - Results Overview Screen
 * Summary view with navigation to detailed sections
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { Icon, Icons } from '../components/Icon';
import { Card } from '../components';
import { colors, typography, spacing, borderRadius, shadows } from '../styles';
import { analyzePrescriptionImage } from '../services/geminiService';

export default function ResultsOverviewScreen({ route, navigation }) {
  const { data, error, message, suggestion, imageUri } = route.params;

  const [currentLanguage, setCurrentLanguage] = useState('English');
  const [translatedData, setTranslatedData] = useState(data);
  const [isTranslating, setIsTranslating] = useState(false);

  const handleLanguageChange = async (language) => {
    if (language === currentLanguage) return;

    setCurrentLanguage(language);
    setIsTranslating(true);

    try {
      const result = await analyzePrescriptionImage(imageUri, language);
      setTranslatedData(result);
    } catch (error) {
      console.error('Translation error:', error);
      Alert.alert(
        'Translation Error',
        'Could not translate to selected language. Please try again.',
      );
      setCurrentLanguage('English');
    } finally {
      setIsTranslating(false);
    }
  };

  const handleNewScan = () => {
    navigation.navigate('Upload');
  };

  const handleSavePrescription = () => {
    // Mock save action - will connect to backend
    Alert.alert('Saved', 'Prescription saved to your history');
  };

  // Error State
  if (error || translatedData?.status === 'failed') {
    return (
      <View style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.errorContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.errorIconContainer}>
            <Icon name={Icons.warning} size={64} color={colors.warning} />
          </View>
          <Text style={styles.errorTitle}>Could not analyze prescription</Text>
          <Text style={styles.errorMessage}>
            {message || translatedData?.message || 'Please try again with a clearer image'}
          </Text>
          {suggestion && (
            <View style={styles.suggestionBox}>
              <Text style={styles.suggestionText}>{suggestion}</Text>
            </View>
          )}
          <TouchableOpacity
            style={styles.retryButton}
            onPress={handleNewScan}
            activeOpacity={0.9}
          >
            <Icon name={Icons.cameraAlt} size={20} color={colors.white} />
            <Text style={styles.retryButtonText}>Try Again</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  // Success State
  return (
    <View style={styles.container}>
      {/* Language Selector */}
      <View style={styles.languageBar}>
        <Icon name={Icons.translate} size={20} color={colors.primary} />
        <Text style={styles.languageLabel}>Language:</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={currentLanguage}
            onValueChange={handleLanguageChange}
            style={styles.picker}
            enabled={!isTranslating}
          >
            <Picker.Item label="English" value="English" />
            <Picker.Item label="हिंदी" value="Hindi" />
            <Picker.Item label="తెలుగు" value="Telugu" />
          </Picker>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Partial Warning */}
        {translatedData?.status === 'partial' && (
          <Card style={styles.warningCard}>
            <View style={styles.warningHeader}>
              <Icon name={Icons.warning} size={24} color={colors.warning} />
              <Text style={styles.warningText}>{translatedData.message}</Text>
            </View>
          </Card>
        )}

        {/* Translating */}
        {isTranslating && (
          <Card style={styles.translatingCard}>
            <Text style={styles.translatingText}>
              Translating to {currentLanguage}...
            </Text>
          </Card>
        )}

        {/* Analysis Summary */}
        <Card>
          <View style={styles.summaryHeader}>
            <Icon name={Icons.checkCircle} size={32} color={colors.success} />
            <View style={styles.summaryHeaderText}>
              <Text style={styles.summaryTitle}>Analysis Complete</Text>
              <Text style={styles.summarySubtitle}>
                {new Date().toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </Text>
            </View>
          </View>

          <View style={styles.summaryStats}>
            <SummaryStatItem
              icon={Icons.medication}
              value={translatedData?.medicines?.length || 0}
              label="Medicines"
            />
            <View style={styles.statDivider} />
            <SummaryStatItem
              icon={Icons.restaurant}
              value={
                (translatedData?.nutrition?.recommended?.length || 0) +
                (translatedData?.nutrition?.avoid?.length || 0)
              }
              label="Diet Tips"
            />
            <View style={styles.statDivider} />
            <SummaryStatItem
              icon={Icons.warning}
              value={translatedData?.warnings?.length || 0}
              label="Warnings"
            />
          </View>
        </Card>

        {/* Medicines Section */}
        {translatedData?.medicines && translatedData.medicines.length > 0 && (
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('MedicineDetails', {
                medicines: translatedData.medicines,
                language: currentLanguage,
              })
            }
            activeOpacity={0.7}
          >
            <Card style={styles.sectionCard}>
              <View style={styles.sectionHeader}>
                <View style={styles.sectionIconBox}>
                  <Icon name={Icons.medication} size={28} color={colors.primary} />
                </View>
                <View style={styles.sectionInfo}>
                  <Text style={styles.sectionTitle}>Your Medicines</Text>
                  <Text style={styles.sectionSubtitle}>
                    {translatedData.medicines.length} medicine
                    {translatedData.medicines.length !== 1 ? 's' : ''} found
                  </Text>
                </View>
                <Icon name={Icons.arrowForward} size={24} color={colors.gray400} />
              </View>

              {/* Preview first 2 medicines */}
              <View style={styles.preview}>
                {translatedData.medicines.slice(0, 2).map((med, index) => (
                  <View key={index} style={styles.previewItem}>
                    <View style={styles.previewBullet} />
                    <Text style={styles.previewText}>{med.name}</Text>
                  </View>
                ))}
                {translatedData.medicines.length > 2 && (
                  <Text style={styles.previewMore}>
                    +{translatedData.medicines.length - 2} more
                  </Text>
                )}
              </View>
            </Card>
          </TouchableOpacity>
        )}

        {/* Nutrition Section */}
        {translatedData?.nutrition && (
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('NutritionDetails', {
                nutrition: translatedData.nutrition,
                language: currentLanguage,
              })
            }
            activeOpacity={0.7}
          >
            <Card style={styles.sectionCard}>
              <View style={styles.sectionHeader}>
                <View style={styles.sectionIconBox}>
                  <Icon name={Icons.restaurant} size={28} color={colors.secondary} />
                </View>
                <View style={styles.sectionInfo}>
                  <Text style={styles.sectionTitle}>Nutrition Guidance</Text>
                  <Text style={styles.sectionSubtitle}>
                    Dietary recommendations for your treatment
                  </Text>
                </View>
                <Icon name={Icons.arrowForward} size={24} color={colors.gray400} />
              </View>
            </Card>
          </TouchableOpacity>
        )}

        {/* Warnings Section */}
        {translatedData?.warnings && translatedData.warnings.length > 0 && (
          <Card style={styles.warningsCard}>
            <View style={styles.sectionHeader}>
              <Icon name={Icons.warning} size={24} color={colors.error} />
              <Text style={styles.warningsTitle}>Important Warnings</Text>
            </View>
            <View style={styles.warningsPreview}>
              {translatedData.warnings.slice(0, 2).map((warning, index) => (
                <View key={index} style={styles.warningItem}>
                  <Text style={styles.warningBullet}>•</Text>
                  <Text style={styles.warningItemText}>{warning}</Text>
                </View>
              ))}
              {translatedData.warnings.length > 2 && (
                <Text style={styles.previewMore}>
                  +{translatedData.warnings.length - 2} more warnings
                </Text>
              )}
            </View>
          </Card>
        )}

        {/* Disclaimer */}
        <Card style={styles.disclaimerCard}>
          <View style={styles.disclaimerHeader}>
            <Icon name={Icons.info} size={20} color={colors.info} />
            <Text style={styles.disclaimerTitle}>Medical Disclaimer</Text>
          </View>
          <Text style={styles.disclaimerText}>
            This information is for educational purposes only. Always consult your
            doctor or pharmacist for medical decisions.
          </Text>
        </Card>

        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Action Bar */}
      <View style={styles.actionBar}>
        <TouchableOpacity
          onPress={handleSavePrescription}
          style={styles.actionButton}
        >
          <Icon name={Icons.done} size={20} color={colors.primary} />
          <Text style={styles.actionText}>Save</Text>
        </TouchableOpacity>

        <View style={styles.actionDivider} />

        <TouchableOpacity onPress={handleNewScan} style={styles.actionButton}>
          <Icon name={Icons.cameraAlt} size={20} color={colors.primary} />
          <Text style={styles.actionText}>New Scan</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// Summary Stat Item Component
const SummaryStatItem = ({ icon, value, label }) => (
  <View style={styles.summaryStatItem}>
    <Icon name={icon} size={20} color={colors.primary} />
    <Text style={styles.summaryStatValue}>{value}</Text>
    <Text style={styles.summaryStatLabel}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  // Language Bar
  languageBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  languageLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.gray700,
    marginLeft: spacing.sm,
    marginRight: spacing.sm,
  },
  pickerContainer: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
  },
  picker: {
    height: 40,
  },

  // Content
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: spacing.lg,
  },

  // Warning Card
  warningCard: {
    backgroundColor: colors.warningLight,
    borderLeftWidth: 4,
    borderLeftColor: colors.warning,
    marginBottom: spacing.md,
  },
  warningHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  warningText: {
    flex: 1,
    fontSize: 14,
    color: colors.gray700,
    marginLeft: spacing.sm,
  },

  // Translating
  translatingCard: {
    backgroundColor: colors.infoLight,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  translatingText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.info,
  },

  // Summary
  summaryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  summaryHeaderText: {
    flex: 1,
    marginLeft: spacing.md,
  },
  summaryTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.gray900,
    marginBottom: 2,
  },
  summarySubtitle: {
    fontSize: 13,
    color: colors.gray600,
  },
  summaryStats: {
    flexDirection: 'row',
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  summaryStatItem: {
    flex: 1,
    alignItems: 'center',
  },
  summaryStatValue: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.gray900,
    marginTop: spacing.xs,
    marginBottom: 2,
  },
  summaryStatLabel: {
    fontSize: 12,
    color: colors.gray600,
  },
  statDivider: {
    width: 1,
    backgroundColor: colors.divider,
  },

  // Section Cards
  sectionCard: {
    marginBottom: spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionIconBox: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.md,
    backgroundColor: colors.primary50,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  sectionInfo: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.gray900,
    marginBottom: 2,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: colors.gray600,
  },

  // Preview
  preview: {
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  previewItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  previewBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.primary,
    marginRight: spacing.sm,
  },
  previewText: {
    fontSize: 14,
    color: colors.gray700,
  },
  previewMore: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.primary,
    marginTop: spacing.xs,
  },

  // Warnings
  warningsCard: {
    backgroundColor: colors.errorLight,
    borderLeftWidth: 4,
    borderLeftColor: colors.error,
    marginBottom: spacing.md,
  },
  warningsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.gray900,
    marginLeft: spacing.sm,
  },
  warningsPreview: {
    marginTop: spacing.md,
  },
  warningItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  warningBullet: {
    fontSize: 16,
    color: colors.error,
    marginRight: spacing.sm,
    width: 16,
  },
  warningItemText: {
    flex: 1,
    fontSize: 14,
    color: colors.gray700,
  },

  // Disclaimer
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
    fontSize: 14,
    fontWeight: '600',
    color: colors.gray800,
    marginLeft: spacing.sm,
  },
  disclaimerText: {
    fontSize: 13,
    color: colors.gray600,
    lineHeight: 20,
  },

  // Error State
  errorContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: spacing.xl,
  },
  errorIconContainer: {
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.gray900,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  errorMessage: {
    fontSize: 15,
    color: colors.gray600,
    textAlign: 'center',
    marginBottom: spacing.lg,
    lineHeight: 22,
  },
  suggestionBox: {
    backgroundColor: colors.infoLight,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  suggestionText: {
    fontSize: 14,
    color: colors.gray700,
    lineHeight: 20,
  },
  retryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    ...shadows.medium,
  },
  retryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.white,
    marginLeft: spacing.sm,
  },

  // Action Bar
  actionBar: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    ...shadows.medium,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm,
  },
  actionText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.primary,
    marginLeft: spacing.sm,
  },
  actionDivider: {
    width: 1,
    backgroundColor: colors.divider,
    marginHorizontal: spacing.sm,
  },

  bottomSpacing: {
    height: spacing.xl,
  },
});
