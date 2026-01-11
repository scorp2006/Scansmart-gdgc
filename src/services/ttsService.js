import * as Speech from 'expo-speech';

// Language code mapping
const languageCodes = {
  'English': 'en-IN',
  'Hindi': 'hi-IN',
  'Telugu': 'te-IN',
};

/**
 * Speak text using Expo Speech
 * @param {string} text - Text to speak
 * @param {string} language - Language (English, Hindi, Telugu)
 */
export const speakText = async (text, language = 'English') => {
  try {
    const languageCode = languageCodes[language] || 'en-IN';

    await Speech.speak(text, {
      language: languageCode,
      pitch: 1.0,
      rate: 0.75, // Slightly slower for clarity
    });

    console.log(`Speaking in ${language}:`, text.substring(0, 50) + '...');
  } catch (error) {
    console.error('TTS speak error:', error);
    throw error;
  }
};

/**
 * Stop speaking
 */
export const stopSpeaking = async () => {
  try {
    await Speech.stop();
    console.log('TTS stopped');
  } catch (error) {
    console.error('TTS stop error:', error);
  }
};

/**
 * Check if TTS is speaking
 */
export const isSpeaking = async () => {
  try {
    return await Speech.isSpeakingAsync();
  } catch (error) {
    return false;
  }
};

/**
 * Create summary text from prescription data
 * @param {Object} data - Prescription analysis data
 * @returns {string} - Summary text for TTS
 */
export const createSummaryText = (data) => {
  let text = 'Your prescription summary. ';

  // Add medicines
  if (data.medicines && data.medicines.length > 0) {
    text += `You have ${data.medicines.length} medicine${data.medicines.length > 1 ? 's' : ''}. `;

    data.medicines.forEach((med, index) => {
      text += `Medicine ${index + 1}: ${med.name}. `;
      if (med.purpose) {
        text += `This is for ${med.purpose}. `;
      }
      if (med.dosage) {
        text += `Dosage: ${med.dosage}. `;
      }
      if (med.timing) {
        text += `Take ${med.timing}. `;
      }
    });
  }

  // Add nutrition guidance
  if (data.nutrition) {
    if (data.nutrition.recommended && data.nutrition.recommended.length > 0) {
      text += 'Recommended foods: ';
      text += data.nutrition.recommended.join(', ') + '. ';
    }

    if (data.nutrition.avoid && data.nutrition.avoid.length > 0) {
      text += 'Foods to avoid: ';
      text += data.nutrition.avoid.join(', ') + '. ';
    }

    if (data.nutrition.tips && data.nutrition.tips.length > 0) {
      text += 'Important tips: ';
      text += data.nutrition.tips.join('. ') + '. ';
    }
  }

  // Add warnings
  if (data.warnings && data.warnings.length > 0) {
    text += 'Important warnings: ';
    text += data.warnings.join('. ') + '. ';
  }

  return text;
};
