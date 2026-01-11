/**
 * PharmAssist Professional - Login Screen
 * Google Authentication for user tracking
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Icon, Icons } from '../components/Icon';
import { colors, typography, spacing, borderRadius, shadows } from '../styles';

export default function LoginScreen({ navigation }) {
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setLoading(true);

    // TODO: Implement actual Google Sign-In
    // For now, simulate login
    setTimeout(() => {
      setLoading(false);
      // Navigate to main app
      navigation.replace('MainApp');
    }, 1500);
  };

  const handleGuestLogin = () => {
    // Skip login and go to app
    navigation.replace('MainApp');
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* Logo */}
        <View style={styles.logoContainer}>
          <Icon name={Icons.prescription} size={80} color={colors.primary} />
        </View>

        {/* Branding */}
        <Text style={styles.appName}>PharmAssist</Text>
        <Text style={styles.description}>
          Your personal prescription assistant
        </Text>

        {/* Login Buttons */}
        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            style={styles.googleButton}
            onPress={handleGoogleLogin}
            activeOpacity={0.9}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator size="small" color={colors.white} />
            ) : (
              <>
                <Icon name="login" size={24} color={colors.white} />
                <Text style={styles.googleButtonText}>Continue with Google</Text>
              </>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.guestButton}
            onPress={handleGuestLogin}
            activeOpacity={0.7}
          >
            <Text style={styles.guestButtonText}>Continue as Guest</Text>
          </TouchableOpacity>
        </View>

        {/* Features */}
        <View style={styles.features}>
          <FeatureItem icon={Icons.checkCircle} text="AI-powered analysis" />
          <FeatureItem icon={Icons.translate} text="Multi-language support" />
          <FeatureItem icon={Icons.notifications} text="Medication reminders" />
        </View>

        {/* Disclaimer */}
        <Text style={styles.disclaimer}>
          By continuing, you agree to our Terms of Service and Privacy Policy
        </Text>
      </View>
    </View>
  );
}

const FeatureItem = ({ icon, text }) => (
  <View style={styles.featureItem}>
    <Icon name={icon} size={16} color={colors.success} />
    <Text style={styles.featureText}>{text}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxl * 2,
    alignItems: 'center',
  },

  // Logo
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.primary50,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },

  // Branding
  appName: {
    fontSize: 36,
    fontWeight: '700',
    color: colors.gray900,
    marginBottom: spacing.md,
  },
  description: {
    fontSize: 16,
    color: colors.gray600,
    textAlign: 'center',
    marginBottom: spacing.xxl,
  },

  // Buttons
  buttonsContainer: {
    width: '100%',
    marginBottom: spacing.xl,
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: borderRadius.lg,
    paddingVertical: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.medium,
  },
  googleButtonText: {
    fontSize: 17,
    fontWeight: '600',
    color: colors.white,
    marginLeft: spacing.sm,
  },
  guestButton: {
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  guestButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.gray600,
  },

  // Features
  features: {
    width: '100%',
    marginBottom: spacing.xl,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  featureText: {
    fontSize: 14,
    color: colors.gray700,
    marginLeft: spacing.sm,
  },

  // Disclaimer
  disclaimer: {
    fontSize: 12,
    color: colors.gray500,
    textAlign: 'center',
    lineHeight: 18,
  },
});
