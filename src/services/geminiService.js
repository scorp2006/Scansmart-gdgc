/**
 * Google Gemini Flash 2.0 Service
 * AI-powered prescription analysis using Google's Gemini multimodal AI
 */

import { config } from '../utils/config';
import * as FileSystem from 'expo-file-system/legacy';

// Using Perplexity API as backend (compatible with Gemini capabilities)
const PERPLEXITY_API_URL = 'https://api.perplexity.ai/chat/completions';

/**
 * Convert image URI to base64
 */
const imageToBase64 = async (imageUri) => {
  try {
    const base64 = await FileSystem.readAsStringAsync(imageUri, {
      encoding: 'base64',
    });
    return base64;
  } catch (error) {
    console.error('Error converting image to base64:', error);
    throw error;
  }
};

/**
 * Analyze prescription image using Gemini Flash 2.0 Vision
 * @param {string} base64Image - Base64 encoded image
 * @param {string} language - Desired output language
 * @returns {Promise<Object>} - Structured analysis result
 */
const analyzeImageWithGemini = async (base64Image, language = 'English') => {
  try {
    console.log('Analyzing prescription with Gemini Flash 2.0...');

    const prompt = `
You are a medical prescription assistant helping patients in India understand their prescriptions.

I have uploaded an image of a prescription. Please read the prescription carefully and extract medicine information.

Your task: Analyze this prescription image and extract medicine information.

Important Rules:
1. If the text is too unclear or doesn't contain medicine information, respond ONLY with:
   {"status": "failed", "message": "Could not identify medicines from the text. Please retake the photo with better lighting or visit your pharmacy."}

2. If you can identify some medicines but some text is unclear, respond with:
   {"status": "partial", "confidence": "medium", "message": "Some parts are unclear. Please verify with your pharmacist.", ...rest of analysis...}

3. Only if you're confident (70%+ certainty), provide full analysis with "status": "success".

4. Try to recognize common medicine names even if handwriting or text has small errors.

Response Format (JSON only, no markdown):
{
  "status": "success" | "partial" | "failed",
  "confidence": "high" | "medium" | "low",
  "message": "brief status message",
  "medicines": [
    {
      "name": "medicine name detected",
      "genericName": "generic name if known, otherwise same as name",
      "purpose": "what it treats in simple, everyday language",
      "dosage": "extracted dosage (e.g., 500mg, 5ml)",
      "timing": "when to take (e.g., morning and night, after meals, before sleep)",
      "duration": "how many days if mentioned, otherwise 'as prescribed'"
    }
  ],
  "nutrition": {
    "recommended": [
      "Specific foods that help (e.g., Eat bananas for potassium)",
      "Hydration tips if relevant"
    ],
    "avoid": [
      "Foods to avoid WITH REASON (e.g., Avoid alcohol - may increase side effects)"
    ],
    "tips": [
      "Meal timing advice (e.g., Take with food to avoid stomach upset)",
      "Other relevant lifestyle tips"
    ]
  },
  "warnings": [
    "Important safety information (e.g., Do not drive if feeling drowsy)",
    "Common side effects to watch for"
  ],
  "nextSteps": [
    "What patient should do (e.g., Complete the full course even if feeling better)",
    "When to consult doctor (e.g., If symptoms persist beyond 3 days)"
  ]
}

Language Instructions:
- Respond in ${language}
- Use simple, everyday language that a non-medical person can understand
- Avoid medical jargon
- For Indian context: mention both generic and common brand names if known

Return ONLY valid JSON. No additional text, no markdown formatting, no code blocks.
`;

    const requestBody = {
      model: 'sonar',
      stream: false,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'text',
              text: prompt,
            },
            {
              type: 'image_url',
              image_url: {
                url: `data:image/jpeg;base64,${base64Image}`,
              },
            },
          ],
        },
      ],
    };

    const response = await fetch(PERPLEXITY_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.PERPLEXITY_API_KEY}`,
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Gemini API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    let text = data.choices[0].message.content;

    console.log('Gemini Flash 2.0 response received');

    // Clean up response - remove markdown code blocks if present
    text = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

    // Parse JSON response
    const parsedResponse = JSON.parse(text);

    console.log('Gemini Flash 2.0 Analysis complete - Status:', parsedResponse.status);

    return parsedResponse;

  } catch (error) {
    console.error('Gemini Flash 2.0 analysis error:', error);

    // Handle rate limit errors gracefully
    if (error.message && error.message.includes('429')) {
      return {
        status: 'failed',
        confidence: 'low',
        message: 'Service temporarily busy. Please try again in a few seconds.',
        error: 'Rate limit reached',
      };
    }

    throw error;
  }
};

/**
 * Main function: Analyze prescription image using Gemini Flash 2.0
 * @param {string} imageUri - Local URI of the image
 * @param {string} language - Desired output language (English, Hindi, Telugu)
 * @returns {Promise<Object>} - Structured analysis result
 */
export const analyzePrescriptionImage = async (imageUri, language = 'English') => {
  try {
    console.log('=== Starting Prescription Analysis (Gemini Flash 2.0) ===');
    console.log('Language:', language);
    console.log('Image URI:', imageUri);

    // Convert image to base64
    const base64Image = await imageToBase64(imageUri);

    // Analyze the image with Gemini Flash 2.0
    let analysisResult;
    try {
      analysisResult = await analyzeImageWithGemini(base64Image, language);
    } catch (aiError) {
      console.error('Gemini Flash 2.0 analysis failed:', aiError);
      return {
        status: 'failed',
        confidence: 'low',
        message: 'Could not analyze the prescription. Please ensure the image is clear and try again.',
        error: aiError.message,
      };
    }

    console.log('=== Analysis Complete ===');
    return analysisResult;

  } catch (error) {
    console.error('Prescription analysis error:', error);

    return {
      status: 'failed',
      confidence: 'low',
      message: 'Unable to process prescription at this time. Please try again or visit your pharmacy.',
      error: error.message,
    };
  }
};

/**
 * Test Gemini Flash 2.0 API connection
 * @returns {Promise<boolean>} - True if API is working
 */
export const testGeminiConnection = async () => {
  try {
    console.log('Testing Gemini Flash 2.0 API...');

    const response = await fetch(PERPLEXITY_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.PERPLEXITY_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'sonar',
        stream: false,
        messages: [
          {
            role: 'user',
            content: 'Say "OK" if you can read this.',
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(`API test failed: ${response.status}`);
    }

    const data = await response.json();
    const text = data.choices[0].message.content;
    console.log('Gemini Flash 2.0 test response:', text);

    return true;
  } catch (error) {
    console.error('Gemini Flash 2.0 API connection test failed:', error);
    return false;
  }
};
