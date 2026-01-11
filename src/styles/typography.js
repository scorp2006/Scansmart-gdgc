// PharmAssist Professional - Typography System
// Corporate medical-grade typography

import { colors } from './colors';

export const typography = {
  // Display - For hero sections and major headings
  display: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.gray900,
    letterSpacing: -0.8,
    lineHeight: 40,
  },

  // Headings - Hierarchical structure
  h1: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.gray900,
    letterSpacing: -0.6,
    lineHeight: 36,
  },
  h2: {
    fontSize: 24,
    fontWeight: '600',
    color: colors.gray800,
    letterSpacing: -0.4,
    lineHeight: 32,
  },
  h3: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.gray800,
    letterSpacing: -0.2,
    lineHeight: 28,
  },
  h4: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.gray700,
    letterSpacing: 0,
    lineHeight: 26,
  },
  h5: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.gray700,
    letterSpacing: 0,
    lineHeight: 24,
  },

  // Body Text - Reading content
  body: {
    fontSize: 16,
    fontWeight: '400',
    color: colors.gray700,
    lineHeight: 24,
    letterSpacing: 0.1,
  },
  bodyLarge: {
    fontSize: 18,
    fontWeight: '400',
    color: colors.gray700,
    lineHeight: 28,
    letterSpacing: 0.1,
  },
  bodySmall: {
    fontSize: 14,
    fontWeight: '400',
    color: colors.gray600,
    lineHeight: 22,
    letterSpacing: 0.1,
  },
  bodyBold: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.gray800,
    lineHeight: 24,
    letterSpacing: 0.1,
  },

  // Specialized Text
  caption: {
    fontSize: 13,
    fontWeight: '400',
    color: colors.gray500,
    lineHeight: 18,
    letterSpacing: 0.2,
  },
  overline: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.gray600,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    lineHeight: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.gray700,
    letterSpacing: 0.2,
    lineHeight: 20,
  },

  // Interactive Elements
  button: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
    textTransform: 'none',
  },
  buttonLarge: {
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 0.6,
    textTransform: 'none',
  },
  buttonSmall: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.4,
    textTransform: 'none',
  },

  // Medical/Clinical specific
  medicineTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.medicine,
    lineHeight: 26,
    letterSpacing: -0.2,
  },
  prescriptionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.prescription,
    textTransform: 'uppercase',
    letterSpacing: 1,
    lineHeight: 16,
  },
  dosageText: {
    fontSize: 15,
    fontWeight: '500',
    color: colors.gray800,
    lineHeight: 22,
    fontFamily: 'monospace', // For precise medical info
  },
};

// Contextual text styles for specific use cases
export const textStyles = {
  // Section headers
  sectionTitle: {
    ...typography.h3,
    marginBottom: 16,
  },
  subsectionTitle: {
    ...typography.h4,
    marginBottom: 12,
  },

  // Card content
  cardTitle: {
    ...typography.h4,
    marginBottom: 8,
  },
  cardSubtitle: {
    ...typography.bodySmall,
    color: colors.gray500,
    marginBottom: 4,
  },

  // Instructions and hints
  instruction: {
    ...typography.body,
    color: colors.gray600,
  },
  hint: {
    ...typography.caption,
    fontStyle: 'italic',
    color: colors.gray500,
  },

  // Status and alerts
  alertTitle: {
    ...typography.h5,
    marginBottom: 8,
  },
  alertBody: {
    ...typography.bodySmall,
    lineHeight: 20,
  },

  // Medical information
  medicineInfo: {
    fontSize: 15,
    fontWeight: '400',
    color: colors.gray700,
    lineHeight: 23,
  },
  disclaimer: {
    fontSize: 13,
    fontWeight: '400',
    color: colors.gray500,
    lineHeight: 19,
    fontStyle: 'italic',
  },
};

// Line height multipliers for different content types
export const lineHeights = {
  tight: 1.2,     // Headings
  normal: 1.5,    // Body text
  relaxed: 1.75,  // Medical instructions
};
