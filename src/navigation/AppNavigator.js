/**
 * PharmAssist Professional - Navigation
 * Complete app navigation with tabs and stacks
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Icon, Icons } from '../components/Icon';
import { colors, typography } from '../styles';

// Screens
import LoginScreen from '../screens/LoginScreen';
import DashboardScreen from '../screens/DashboardScreen';
import UploadScreen from '../screens/UploadScreen';
import ProcessingScreen from '../screens/ProcessingScreen';
import ResultsOverviewScreen from '../screens/ResultsOverviewScreen';
import MedicineDetailsScreen from '../screens/MedicineDetailsScreen';
import NutritionDetailsScreen from '../screens/NutritionDetailsScreen';
import HistoryScreen from '../screens/HistoryScreen';
import ProfileScreen from '../screens/ProfileScreen';
import RemindersScreen from '../screens/RemindersScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();
const RootStack = createStackNavigator();

// Stack Navigator for Scan Flow
function ScanStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.white,
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: colors.divider,
        },
        headerTintColor: colors.textPrimary,
        headerTitleStyle: {
          ...typography.h3,
        },
        headerBackTitleVisible: false,
      }}
    >
      <Stack.Screen
        name="Upload"
        component={UploadScreen}
        options={{ title: 'Scan Prescription' }}
      />
      <Stack.Screen
        name="Processing"
        component={ProcessingScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ResultsOverview"
        component={ResultsOverviewScreen}
        options={{ title: 'Analysis Complete' }}
      />
      <Stack.Screen
        name="MedicineDetails"
        component={MedicineDetailsScreen}
        options={{ title: 'Medicine Details' }}
      />
      <Stack.Screen
        name="NutritionDetails"
        component={NutritionDetailsScreen}
        options={{ title: 'Nutrition Guidance' }}
      />
    </Stack.Navigator>
  );
}

// Stack Navigator for History Flow
function HistoryStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.white,
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: colors.divider,
        },
        headerTintColor: colors.textPrimary,
        headerTitleStyle: {
          ...typography.h3,
        },
        headerBackTitleVisible: false,
      }}
    >
      <Stack.Screen
        name="HistoryList"
        component={HistoryScreen}
        options={{ title: 'Prescription History' }}
      />
      <Stack.Screen
        name="ResultsOverview"
        component={ResultsOverviewScreen}
        options={{ title: 'Prescription Details' }}
      />
      <Stack.Screen
        name="MedicineDetails"
        component={MedicineDetailsScreen}
        options={{ title: 'Medicine Details' }}
      />
      <Stack.Screen
        name="NutritionDetails"
        component={NutritionDetailsScreen}
        options={{ title: 'Nutrition Guidance' }}
      />
    </Stack.Navigator>
  );
}

// Stack Navigator for Profile Flow
function ProfileStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.white,
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: colors.divider,
        },
        headerTintColor: colors.textPrimary,
        headerTitleStyle: {
          ...typography.h3,
        },
        headerBackTitleVisible: false,
      }}
    >
      <Stack.Screen
        name="ProfileMain"
        component={ProfileScreen}
        options={{ title: 'Profile & Settings' }}
      />
      <Stack.Screen
        name="Reminders"
        component={RemindersScreen}
        options={{ title: 'Medication Reminders' }}
      />
    </Stack.Navigator>
  );
}

// Main Tab Navigator
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            if (route.name === 'Dashboard') {
              iconName = Icons.home;
            } else if (route.name === 'Scan') {
              iconName = Icons.documentScanner;
            } else if (route.name === 'History') {
              iconName = Icons.prescription;
            } else if (route.name === 'Profile') {
              iconName = Icons.medicalServices;
            }

            return <Icon name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.gray500,
          tabBarStyle: {
            backgroundColor: colors.white,
            borderTopWidth: 1,
            borderTopColor: colors.divider,
            paddingTop: 4,
            paddingBottom: 4,
            height: 60,
          },
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '600',
          },
          headerShown: false,
        })}
      >
        <Tab.Screen
          name="Dashboard"
          component={DashboardScreen}
          options={{ title: 'Home' }}
        />
        <Tab.Screen
          name="Scan"
          component={ScanStack}
          options={{ title: 'Scan' }}
        />
        <Tab.Screen
          name="History"
          component={HistoryStack}
          options={{ title: 'History' }}
        />
        <Tab.Screen
          name="Profile"
          component={ProfileStack}
          options={{ title: 'Profile' }}
        />
      </Tab.Navigator>
  );
}

// Root Navigator with Login
export default function AppNavigator() {
  return (
    <NavigationContainer>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        <RootStack.Screen name="Login" component={LoginScreen} />
        <RootStack.Screen name="MainApp" component={MainTabs} />
      </RootStack.Navigator>
    </NavigationContainer>
  );
}
