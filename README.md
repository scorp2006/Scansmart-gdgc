# PharmAssist Professional

AI-powered prescription analysis app that helps people understand their medications in multiple languages.

## Features

- 📸 Scan prescriptions with camera or upload from gallery
- 🤖 AI-powered prescription analysis using Gemini Flash 2.0
- 💊 Detailed medicine information with dosage and timing
- 🥗 Personalized nutrition guidance
- ⏰ Medication reminders
- 🌍 Multi-language support (English, Hindi, Telugu)
- 📊 Prescription history tracking
- 🔐 Secure Firebase authentication

## Google Technologies Used

1. **Gemini Flash 2.0 API** - AI-powered prescription analysis
2. **Firebase Authentication** - User management
3. **Firestore Database** - Prescription history storage
4. **Firebase Storage** - Image storage
5. **Firebase Cloud Messaging** - Medication reminders
6. **Google Cloud Platform** - Backend infrastructure
7. **Material Design Icons** - UI components
8. **Project IDX** - AI-powered development environment

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- Expo CLI
- Android/iOS device with Expo Go app

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/pharmassist.git
cd PrescriptionCompanionExpo
```

2. Install dependencies:
```bash
npm install
```

3. Configure API keys:
```bash
# Copy the example config file
cp src/utils/config.example.js src/utils/config.js

# Edit config.js and add your API keys:
# - Gemini API: https://aistudio.google.com/app/apikey
# - Perplexity API: https://www.perplexity.ai/settings/api
```

4. Update Firebase configuration:
- Open `src/config/firebase.js`
- Replace with your Firebase project credentials
- Enable Authentication, Firestore, and Storage in Firebase Console

### Running the App

```bash
# Start Expo development server
npx expo start

# Scan QR code with Expo Go app on your phone
```

## Project Structure

```
PrescriptionCompanionExpo/
├── src/
│   ├── components/       # Reusable UI components
│   ├── screens/          # App screens
│   ├── navigation/       # Navigation setup
│   ├── services/         # API services (Gemini, Firebase)
│   ├── config/           # Configuration files
│   ├── styles/           # Design system
│   └── utils/            # Utility functions
├── App.js               # App entry point
└── package.json         # Dependencies
```

## Technologies

- **Frontend**: React Native + Expo
- **AI/ML**: Google Gemini Flash 2.0
- **Backend**: Firebase (Auth, Firestore, Storage)
- **Navigation**: React Navigation
- **Icons**: Material Icons

## Contributing

This project was built for [Google Cloud Hackathon Name]. Feel free to fork and improve!

## License

MIT License

## Contact

For questions or feedback, contact: [your email]
