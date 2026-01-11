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
import { Button, Card, MedicineCard, NutritionInfo } from '../components';
import { Icon, Icons } from '../components/Icon';
import { colors, typography, spacing, borderRadius, shadows } from '../styles';
import { analyzePrescriptionImage } from '../services/geminiService';
import {
  speakText,
  stopSpeaking,
  createSummaryText,
} from '../services/ttsService';

export default function ResultsScreen({ route, navigation }) {
  const { data, error, message, suggestion, imageUri } = route.params;

  const [currentLanguage, setCurrentLanguage] = useState('English');
  const [translatedData, setTranslatedData] = useState(data);
  const [isTranslating, setIsTranslating] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleLanguageChange = async (language) => {
    if (language === currentLanguage) return;

    setCurrentLanguage(language);
    setIsTranslating(true);

    try {
      // Re-analyze prescription in new language
      const result = await analyzePrescriptionImage(imageUri, language);
      setTranslatedData(result);
    } catch (error) {
      console.error('Translation error:', error);
      Alert.alert(
        'Translation Error',
        'Could not translate to selected language. Please try again.',
      );
      setCurrentLanguage('English'); // Revert to English
    } finally {
      setIsTranslating(false);
    }
  };

  const handleSpeak = async () => {
    if (isSpeaking) {
      await stopSpeaking();
      setIsSpeaking(false);
    } else {
      try {
        const summary = createSummaryText(translatedData);
        await speakText(summary, currentLanguage);
        setIsSpeaking(true);

        // Auto-reset speaking state after speech completes
        setTimeout(() => {
          setIsSpeaking(false);
        }, summary.length * 100); // Rough estimate
      } catch (error) {
        console.error('TTS error:', error);
        Alert.alert(
          'Voice Error',
          'Could not play voice output. Please check your device settings.',
        );
        setIsSpeaking(false);
      }
    }
  };

  const handleNewScan = () => {
    navigation.navigate('Upload');
  };

  // Error State
  if (error) {
    return (
      <View style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.errorContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.errorIconContainer}>
            <Icon name={Icons.error} size={64} color={colors.error} />
          </View>
          <Text style={styles.errorTitle}>Could not process prescription</Text>
          <Text style={styles.errorMessage}>{message}</Text>
          {suggestion && (
            <View style={styles.suggestionBox}>
              <Text style={styles.suggestionText}>{suggestion}</Text>
            </View>
          )}
          <Button title="Try Again" onPress={handleNewScan} />
        </ScrollView>
      </View>
    );
  }

  // Failed Analysis State
  if (translatedData?.status === 'failed') {
    return (
      <View style={styles.container}>
        <ScrollView
          contentContainerStyle={styles.errorContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.errorIconContainer}>
            <Icon name={Icons.warning} size={64} color={colors.warning} />
          </View>
          <Text style={styles.errorTitle}>Prescription Unclear</Text>
          <Text style={styles.errorMessage}>{translatedData.message}</Text>
          <View style={styles.suggestionBox}>
            <Text style={styles.suggestionTitle}>What you can do:</Text>
            <Text style={styles.suggestionText}>
              • Visit your pharmacy with the prescription{'\n'}
              • Retake the photo in better lighting{'\n'}
              • Ensure the prescription is clearly visible
            </Text>
          </View>
          <Button title="Scan Another" onPress={handleNewScan} />
        </ScrollView>
      </View>
    );
  }

  // Success/Partial Success State
  return (
    <View style={styles.container}>
      {/* Language Selector - Fixed at top */}
      <View style={styles.languageBar}>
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

      {/* Content */}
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

        {/* Loading Overlay */}
        {isTranslating && (
          <Card style={styles.translatingCard}>
            <Text style={styles.translatingText}>
              Translating to {currentLanguage}...
            </Text>
          </Card>
        )}

        {/* Medicines Section */}
        {translatedData?.medicines && translatedData.medicines.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Icon name={Icons.medication} size={24} color={colors.primary} />
              <Text style={styles.sectionTitle}>Your Medicines</Text>
            </View>
            {translatedData.medicines.map((medicine, index) => (
              <MedicineCard key={index} medicine={medicine} index={index} />
            ))}
          </View>
        )}

        {/* Nutrition Section */}
        {translatedData?.nutrition && (
          <View style={styles.section}>
            <NutritionInfo nutrition={translatedData.nutrition} />
          </View>
        )}

        {/* Warnings Section */}
        {translatedData?.warnings && translatedData.warnings.length > 0 && (
          <View style={styles.section}>
            <Card style={styles.warningsCard}>
              <View style={styles.warningsHeader}>
                <Icon name={Icons.warning} size={24} color={colors.error} />
                <Text style={styles.warningsTitle}>Important Warnings</Text>
              </View>
              {translatedData.warnings.map((warning, index) => (
                <View key={index} style={styles.warningItem}>
                  <Text style={styles.warningBullet}>•</Text>
                  <Text style={styles.warningItemText}>{warning}</Text>
                </View>
              ))}
            </Card>
          </View>
        )}

        {/* Next Steps Section */}
        {translatedData?.nextSteps && translatedData.nextSteps.length > 0 && (
          <View style={styles.section}>
            <Card>
              <View style={styles.nextStepsHeader}>
                <Icon name={Icons.schedule} size={24} color={colors.primary} />
                <Text style={styles.nextStepsTitle}>Next Steps</Text>
              </View>
              {translatedData.nextSteps.map((step, index) => (
                <View key={index} style={styles.nextStepItem}>
                  <Text style={styles.nextStepNumber}>{index + 1}.</Text>
                  <Text style={styles.nextStepText}>{step}</Text>
                </View>
              ))}
            </Card>
          </View>
        )}

        {/* Disclaimer */}
        <Card style={styles.disclaimerCard}>
          <View style={styles.disclaimerHeader}>
            <Icon name={Icons.info} size={24} color={colors.info} />
            <Text style={styles.disclaimerTitle}>Medical Disclaimer</Text>
          </View>
          <Text style={styles.disclaimerText}>
            This information is for educational purposes only and does not
            replace professional medical advice. Always consult your doctor or
            pharmacist for medical decisions.
          </Text>
        </Card>

        {/* Bottom spacing for action bar */}
        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Action Bar - Fixed at bottom */}
      <View style={styles.actionBar}>
        <TouchableOpacity
          onPress={handleSpeak}
          style={styles.actionButton}
          disabled={isTranslating}
        >
          <Icon
            name={isSpeaking ? Icons.volumeUp : Icons.volumeUp}
            size={24}
            color={isSpeaking ? colors.secondary : colors.primary}
          />
          <Text style={[styles.actionText, isSpeaking && styles.actionTextActive]}>
            {isSpeaking ? 'Speaking' : 'Listen'}
          </Text>
        </TouchableOpacity>

        <View style={styles.actionDivider} />

        <TouchableOpacity onPress={handleNewScan} style={styles.actionButton}>
          <Icon name={Icons.cameraAlt} size={24} color={colors.primary} />
          <Text style={styles.actionText}>New Scan</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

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
    ...typography.h4,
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
    padding: spacing.md,
  },
  section: {
    marginBottom: spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...typography.h2,
    marginLeft: spacing.sm,
  },

  // Warning Card (Partial)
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
    ...typography.body,
    marginLeft: spacing.sm,
    flex: 1,
  },

  // Translating
  translatingCard: {
    backgroundColor: colors.infoLight,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  translatingText: {
    ...typography.h4,
    color: colors.info,
  },

  // Warnings Section
  warningsCard: {
    backgroundColor: colors.errorLight,
    borderLeftWidth: 4,
    borderLeftColor: colors.error,
  },
  warningsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  warningsTitle: {
    ...typography.h3,
    marginLeft: spacing.sm,
  },
  warningItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  warningBullet: {
    ...typography.h4,
    color: colors.error,
    marginRight: spacing.sm,
    width: 16,
  },
  warningItemText: {
    ...typography.body,
    flex: 1,
  },

  // Next Steps
  nextStepsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  nextStepsTitle: {
    ...typography.h3,
    marginLeft: spacing.sm,
  },
  nextStepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  nextStepNumber: {
    ...typography.bodyBold,
    color: colors.primary,
    marginRight: spacing.sm,
    width: 24,
  },
  nextStepText: {
    ...typography.body,
    flex: 1,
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
    ...typography.h4,
    marginLeft: spacing.sm,
  },
  disclaimerText: {
    ...typography.bodySmall,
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
    ...typography.h2,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  errorMessage: {
    ...typography.body,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  suggestionBox: {
    backgroundColor: colors.infoLight,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  suggestionTitle: {
    ...typography.h4,
    marginBottom: spacing.sm,
  },
  suggestionText: {
    ...typography.body,
    lineHeight: 24,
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
    ...typography.h4,
    marginLeft: spacing.sm,
  },
  actionTextActive: {
    color: colors.secondary,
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
