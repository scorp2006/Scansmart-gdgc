/**
 * PharmAssist Professional - Profile Screen
 * User profile and application settings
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

export default function ProfileScreen({ navigation }) {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState('English');

  const languages = ['English', 'Hindi', 'Spanish', 'French', 'German'];

  const handleLanguageChange = (language) => {
    Alert.alert(
      'Change Language',
      `Switch to ${language}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Confirm',
          onPress: () => {
            setSelectedLanguage(language);
            Alert.alert('Success', `Language changed to ${language}`);
          },
        },
      ]
    );
  };

  const handleAbout = () => {
    Alert.alert(
      'About PharmAssist',
      'PharmAssist Professional\nVersion 1.0.0\n\nA professional prescription management application designed to help patients understand and manage their medications safely.\n\nDeveloped with clinical accuracy in mind.',
      [{ text: 'OK' }]
    );
  };

  const handleDisclaimer = () => {
    Alert.alert(
      'Medical Disclaimer',
      'PharmAssist is designed to assist with medication information but is not a substitute for professional medical advice, diagnosis, or treatment.\n\nAlways consult your physician or qualified healthcare provider with any questions regarding medical conditions or medications.\n\nNever disregard professional medical advice or delay seeking it because of information provided by this application.',
      [{ text: 'I Understand' }]
    );
  };

  const renderSettingItem = (iconName, iconColor, title, subtitle, onPress, rightComponent) => (
    <TouchableOpacity
      style={styles.settingItem}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
      disabled={!onPress}
    >
      <View style={[styles.settingIcon, { backgroundColor: iconColor + '15' }]}>
        <Icon name={iconName} size={24} color={iconColor} />
      </View>
      <View style={styles.settingContent}>
        <Text style={styles.settingTitle}>{title}</Text>
        {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
      </View>
      {rightComponent || (
        onPress && <Icon name={Icons.arrowForward} size={20} color={colors.gray400} />
      )}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Header */}
        <Card style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <Icon name={Icons.medicalServices} size={40} color={colors.white} />
          </View>
          <Text style={styles.profileName}>PharmAssist User</Text>
          <Text style={styles.profileSubtitle}>Managing your health, professionally</Text>
        </Card>

        {/* Language Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>Preferences</Text>
          <Card style={styles.sectionCard}>
            <View style={styles.settingItem}>
              <View style={[styles.settingIcon, { backgroundColor: colors.info + '15' }]}>
                <Icon name={Icons.translate} size={24} color={colors.info} />
              </View>
              <View style={styles.settingContent}>
                <Text style={styles.settingTitle}>Language</Text>
                <Text style={styles.settingSubtitle}>
                  Current: {selectedLanguage}
                </Text>
              </View>
            </View>

            <View style={styles.languageOptions}>
              {languages.map((language) => (
                <TouchableOpacity
                  key={language}
                  style={[
                    styles.languageButton,
                    selectedLanguage === language && styles.languageButtonActive,
                  ]}
                  onPress={() => handleLanguageChange(language)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.languageButtonText,
                      selectedLanguage === language && styles.languageButtonTextActive,
                    ]}
                  >
                    {language}
                  </Text>
                  {selectedLanguage === language && (
                    <Icon name={Icons.checkCircle} size={16} color={colors.primary} />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </Card>
        </View>

        {/* Notifications */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>Notifications</Text>
          <Card style={styles.sectionCard}>
            {renderSettingItem(
              Icons.notifications,
              colors.warning,
              'Push Notifications',
              'Receive medication reminders',
              null,
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: colors.gray300, true: colors.primary }}
                thumbColor={colors.white}
              />
            )}
          </Card>
        </View>

        {/* Reminders */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>Medication Management</Text>
          <Card style={styles.sectionCard}>
            {renderSettingItem(
              Icons.schedule,
              colors.secondary,
              'Medication Reminders',
              'Manage your medication schedule',
              () => navigation.navigate('Reminders')
            )}
          </Card>
        </View>

        {/* Information */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>Information</Text>
          <Card style={styles.sectionCard}>
            {renderSettingItem(
              Icons.info,
              colors.gray600,
              'About PharmAssist',
              'Version and app information',
              handleAbout
            )}

            <View style={styles.divider} />

            {renderSettingItem(
              Icons.warning,
              colors.error,
              'Medical Disclaimer',
              'Important health information',
              handleDisclaimer
            )}
          </Card>
        </View>

        {/* App Info Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>PharmAssist Professional</Text>
          <Text style={styles.footerSubtext}>
            Your trusted medication companion
          </Text>
          <Text style={styles.footerVersion}>Version 1.0.0</Text>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    padding: spacing.lg,
  },

  // Profile Header
  profileHeader: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    marginBottom: spacing.lg,
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
    ...shadows.medium,
  },
  profileName: {
    ...typography.h3,
    marginBottom: spacing.xs,
  },
  profileSubtitle: {
    ...typography.bodySmall,
    color: colors.gray600,
  },

  // Sections
  section: {
    marginBottom: spacing.lg,
  },
  sectionHeader: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.gray600,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: spacing.sm,
    marginLeft: spacing.xs,
  },
  sectionCard: {
    padding: 0,
  },

  // Setting Item
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
  },
  settingIcon: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    ...typography.h5,
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 13,
    color: colors.gray600,
  },

  // Language Options
  languageOptions: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    gap: spacing.sm,
  },
  languageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.gray50,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 2,
    borderColor: colors.gray200,
  },
  languageButtonActive: {
    backgroundColor: colors.primary50,
    borderColor: colors.primary,
  },
  languageButtonText: {
    fontSize: 15,
    fontWeight: '500',
    color: colors.gray700,
  },
  languageButtonTextActive: {
    color: colors.primary,
    fontWeight: '600',
  },

  // Divider
  divider: {
    height: 1,
    backgroundColor: colors.divider,
    marginHorizontal: spacing.md,
  },

  // Footer
  footer: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  footerText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.gray700,
    marginBottom: spacing.xs,
  },
  footerSubtext: {
    fontSize: 13,
    color: colors.gray500,
    marginBottom: spacing.sm,
  },
  footerVersion: {
    fontSize: 12,
    color: colors.gray400,
  },

  bottomSpacing: {
    height: spacing.xl,
  },
});
