/**
 * PharmAssist Professional - Icon System
 * Production-ready icon component
 */

import React from 'react';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../styles';

/**
 * Professional Icon Component
 * Uses Material Icons for consistent, production-ready design
 */
export const Icon = ({ name, size = 24, color, style, ...props }) => {
  return (
    <MaterialIcons
      name={name}
      size={size}
      color={color || colors.gray700}
      style={style}
      {...props}
    />
  );
};

/**
 * Icon name constants for type safety and consistency
 */
export const Icons = {
  // Medical & Healthcare
  prescription: 'description',
  medication: 'medication',
  localHospital: 'local-hospital',
  localPharmacy: 'local-pharmacy',
  medicalServices: 'medical-services',

  // Actions
  cameraAlt: 'camera-alt',
  photoLibrary: 'photo-library',
  documentScanner: 'document-scanner',
  checkCircle: 'check-circle',
  cancel: 'cancel',

  // Navigation
  arrowBack: 'arrow-back',
  arrowForward: 'arrow-forward',
  home: 'home',
  close: 'close',

  // Information
  info: 'info',
  warning: 'warning',
  error: 'error',

  // Content
  restaurant: 'restaurant',
  block: 'block',
  lightbulb: 'lightbulb',
  notifications: 'notifications',
  volumeUp: 'volume-up',
  translate: 'translate',

  // Status
  schedule: 'schedule',
  done: 'done',
  hourglassEmpty: 'hourglass-empty',
};

export default Icon;
