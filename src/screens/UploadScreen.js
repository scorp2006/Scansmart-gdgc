/**
 * PharmAssist Professional - Upload Screen
 * Production-ready prescription upload interface
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Alert,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Icon, Icons } from '../components/Icon';
import { Button } from '../components';
import { colors, typography, spacing, borderRadius, shadows } from '../styles';

export default function UploadScreen({ navigation }) {
  const [imageUri, setImageUri] = useState(null);

  const requestPermissions = async () => {
    const cameraPermission = await ImagePicker.requestCameraPermissionsAsync();
    const mediaPermission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    return cameraPermission.status === 'granted' && mediaPermission.status === 'granted';
  };

  const handleCamera = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) {
      Alert.alert(
        'Permissions Required',
        'Please grant camera and media library permissions to continue.',
      );
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      quality: 0.8,
      allowsEditing: false,
    });
    if (!result.canceled && result.assets && result.assets.length > 0) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleGallery = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) {
      Alert.alert(
        'Permissions Required',
        'Please grant media library permissions to continue.',
      );
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      quality: 0.8,
      allowsEditing: false,
    });
    if (!result.canceled && result.assets && result.assets.length > 0) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleAnalyze = () => {
    if (!imageUri) {
      Alert.alert('No Image', 'Please select an image first.');
      return;
    }
    navigation.navigate('Processing', {
      imageUri: imageUri,
    });
  };

  const handleRetake = () => {
    setImageUri(null);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {!imageUri ? (
        <View style={styles.uploadOptions}>
          {/* Instructions */}
          <View style={styles.instructionsCard}>
            <View style={styles.instructionHeader}>
              <Icon name={Icons.documentScanner} size={32} color={colors.primary} />
              <Text style={styles.instructionTitle}>
                Document Requirements
              </Text>
            </View>
            <Text style={styles.instructionText}>
              For optimal analysis, ensure your prescription image meets these criteria:
            </Text>
            <View style={styles.requirementsList}>
              <RequirementItem text="Well-lit and clearly visible" />
              <RequirementItem text="No blur or out-of-focus areas" />
              <RequirementItem text="Complete document in frame" />
              <RequirementItem text="Flat surface, minimal shadows" />
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionsContainer}>
            <TouchableOpacity
              style={styles.primaryAction}
              onPress={handleCamera}
              activeOpacity={0.9}
            >
              <Icon name={Icons.cameraAlt} size={24} color={colors.white} />
              <View style={styles.actionText}>
                <Text style={styles.actionTitle}>Open Camera</Text>
                <Text style={styles.actionSubtitle}>Capture new prescription</Text>
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryAction}
              onPress={handleGallery}
              activeOpacity={0.9}
            >
              <Icon name={Icons.photoLibrary} size={24} color={colors.primary} />
              <View style={styles.actionText}>
                <Text style={styles.secondaryActionTitle}>Choose from Gallery</Text>
                <Text style={styles.secondaryActionSubtitle}>Select existing image</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <View style={styles.previewContainer}>
          <Text style={styles.previewTitle}>Document Preview</Text>
          <View style={styles.imageContainer}>
            <Image
              source={{ uri: imageUri }}
              style={styles.image}
              resizeMode="contain"
            />
          </View>
          <View style={styles.previewActions}>
            <TouchableOpacity
              style={styles.analyzeButton}
              onPress={handleAnalyze}
              activeOpacity={0.9}
            >
              <Icon name={Icons.checkCircle} size={20} color={colors.white} />
              <Text style={styles.analyzeButtonText}>Analyze Prescription</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleRetake}
              style={styles.retakeButton}
            >
              <Icon name={Icons.cancel} size={20} color={colors.gray600} />
              <Text style={styles.retakeText}>Retake</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const RequirementItem = ({ text }) => (
  <View style={styles.requirementItem}>
    <Icon name={Icons.checkCircle} size={18} color={colors.success} />
    <Text style={styles.requirementText}>{text}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  contentContainer: {
    flexGrow: 1,
    padding: spacing.lg,
  },

  // Upload Options
  uploadOptions: {
    flex: 1,
    justifyContent: 'space-between',
  },
  instructionsCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.small,
    marginBottom: spacing.lg,
  },
  instructionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  instructionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.gray900,
    marginLeft: spacing.md,
  },
  instructionText: {
    fontSize: 14,
    color: colors.gray600,
    lineHeight: 20,
    marginBottom: spacing.md,
  },
  requirementsList: {
    marginTop: spacing.sm,
  },
  requirementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  requirementText: {
    fontSize: 14,
    color: colors.gray700,
    marginLeft: spacing.sm,
    flex: 1,
  },

  // Actions
  actionsContainer: {
    marginBottom: spacing.xl,
  },
  primaryAction: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.medium,
    marginBottom: spacing.md,
  },
  actionText: {
    flex: 1,
    marginLeft: spacing.md,
  },
  actionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.white,
  },
  actionSubtitle: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 2,
  },
  secondaryAction: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  secondaryActionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.primary,
  },
  secondaryActionSubtitle: {
    fontSize: 13,
    color: colors.gray600,
    marginTop: 2,
  },

  // Preview
  previewContainer: {
    flex: 1,
  },
  previewTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.gray900,
    marginBottom: spacing.md,
  },
  imageContainer: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    ...shadows.medium,
    overflow: 'hidden',
    aspectRatio: 3 / 4,
    marginBottom: spacing.lg,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  previewActions: {
    marginBottom: spacing.xl,
  },
  analyzeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    ...shadows.medium,
    marginBottom: spacing.md,
  },
  analyzeButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.white,
    marginLeft: spacing.sm,
  },
  retakeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
  },
  retakeText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.gray600,
    marginLeft: spacing.sm,
  },
});
