/**
 * PharmAssist Professional - Processing Screen
 * Production-ready analysis loading state
 */

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { Icon, Icons } from '../components/Icon';
import { colors, typography, spacing, borderRadius } from '../styles';
import { analyzePrescriptionImage } from '../services/geminiService';

export default function ProcessingScreen({ route, navigation }) {
  const { imageUri } = route.params;
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    { label: 'Processing Image', icon: Icons.documentScanner },
    { label: 'Analyzing Content', icon: Icons.lightbulb },
    { label: 'Generating Insights', icon: Icons.checkCircle },
  ];

  useEffect(() => {
    processImage();
  }, []);

  const processImage = async () => {
    try {
      // Simulate step progression
      const stepInterval = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev < steps.length - 1) {
            return prev + 1;
          } else {
            clearInterval(stepInterval);
            return prev;
          }
        });
      }, 1500);

      // Actual API call
      const result = await analyzePrescriptionImage(imageUri, 'English');

      clearInterval(stepInterval);

      if (result.status === 'failed' || result.error) {
        navigation.replace('ResultsOverview', {
          error: true,
          message: result.message || 'Analysis failed. Please try again.',
          suggestion: 'Ensure the prescription is clear and well-lit.',
          imageUri,
        });
      } else {
        navigation.replace('ResultsOverview', {
          data: result,
          imageUri,
        });
      }
    } catch (error) {
      console.error('Processing error:', error);
      navigation.replace('ResultsOverview', {
        error: true,
        message: 'Unable to process prescription. Please try again.',
        suggestion: 'Check your internet connection and try again.',
        imageUri,
      });
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>

        <Text style={styles.title}>Analyzing Prescription</Text>
        <Text style={styles.subtitle}>
          Processing your document with clinical-grade AI
        </Text>

        <View style={styles.stepsContainer}>
          {steps.map((step, index) => (
            <ProcessingStep
              key={index}
              label={step.label}
              icon={step.icon}
              completed={index < currentStep}
              active={index === currentStep}
            />
          ))}
        </View>
      </View>
    </View>
  );
}

const ProcessingStep = ({ label, icon, completed, active }) => (
  <View style={styles.step}>
    <View
      style={[
        styles.stepIcon,
        active && styles.stepIconActive,
        completed && styles.stepIconCompleted,
      ]}
    >
      {completed ? (
        <Icon name={Icons.done} size={20} color={colors.white} />
      ) : (
        <Icon
          name={icon}
          size={20}
          color={active ? colors.white : colors.gray400}
        />
      )}
    </View>
    <Text
      style={[
        styles.stepLabel,
        (active || completed) && styles.stepLabelActive,
      ]}
    >
      {label}
    </Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  iconContainer: {
    marginBottom: spacing.xl,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.gray900,
    marginBottom: spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: colors.gray600,
    textAlign: 'center',
    marginBottom: spacing.xxl,
  },
  stepsContainer: {
    width: '100%',
  },
  step: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  stepIcon: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.full,
    backgroundColor: colors.gray100,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  stepIconActive: {
    backgroundColor: colors.primary,
  },
  stepIconCompleted: {
    backgroundColor: colors.success,
  },
  stepLabel: {
    fontSize: 16,
    color: colors.gray500,
  },
  stepLabelActive: {
    color: colors.gray900,
    fontWeight: '600',
  },
});
