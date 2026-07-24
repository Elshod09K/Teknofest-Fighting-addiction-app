// ZİHİN KORUYUCU - Navigation Structure
// Using Expo Router for file-based routing

import { Stack } from 'expo-router';
import React from 'react';

// Auth Stack - Unauthenticated users
export function AuthStack() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)/login" />
      <Stack.Screen name="(auth)/register" />
      <Stack.Screen name="(auth)/forgot-password" />
      <Stack.Screen name="(auth)/consent" />
    </Stack>
  );
}

// Onboarding Stack - First-time users
export function OnboardingStack() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(onboarding)/welcome" />
      <Stack.Screen name="(onboarding)/language" />
      <Stack.Screen name="(onboarding)/profile" />
      <Stack.Screen name="(onboarding)/concerns" />
      <Stack.Screen name="(onboarding)/notifications" />
      <Stack.Screen name="(onboarding)/complete" />
    </Stack>
  );
}

// Main App Stack - Authenticated users
export function MainStack() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)/home" />
      <Stack.Screen name="(tabs)/risk" />
      <Stack.Screen name="(tabs)/interventions" />
      <Stack.Screen name="(tabs)/interventions/[id]" />
      <Stack.Screen name="(tabs)/yedam" />
      <Stack.Screen name="(tabs)/yedam/[id]" />
      <Stack.Screen name="(tabs)/circles" />
      <Stack.Screen name="(tabs)/circles/[id]" />
      <Stack.Screen name="(tabs)/profile" />
      <Stack.Screen name="(tabs)/settings" />
      <Stack.Screen name="(tabs)/settings/language" />
      <Stack.Screen name="(tabs)/settings/notifications" />
      <Stack.Screen name="(tabs)/settings/privacy" />
      <Stack.Screen name="(tabs)/settings/about" />
      <Stack.Screen name="(tabs)/settings/help" />
    </Stack>
  );
}

// Crisis/Modal Stack
export function CrisisStack() {
  return (
    <Stack screenOptions={{ presentation: 'modal', headerShown: false }}>
      <Stack.Screen name="crisis" />
      <Stack.Screen name="crisis/resources" />
      <Stack.Screen name="crisis/chat" />
    </Stack>
  );
}

// Root Layout
export function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(root)/_layout" />
    </Stack>
  );
}

// Route names for type-safe navigation
export const routes = {
  // Auth
  login: '/login',
  register: '/register',
  forgotPassword: '/forgot-password',
  consent: '/consent',

  // Onboarding
  welcome: '/welcome',
  language: '/language',
  onboardingProfile: '/profile',
  concerns: '/concerns',
  notifications: '/notifications',
  onboardingComplete: '/onboarding-complete',

  // Main tabs
  home: '/',
  risk: '/risk',
  interventions: '/interventions',
  interventionDetail: (id: string) => `/interventions/${id}`,
  yedam: '/yedam',
  yedamDetail: (id: string) => `/yedam/${id}`,
  circles: '/circles',
  circleDetail: (id: string) => `/circles/${id}`,
  profile: '/profile',
  settings: '/settings',
  settingsLanguage: '/settings/language',
  settingsNotifications: '/settings/notifications',
  settingsPrivacy: '/settings/privacy',
  settingsAbout: '/settings/about',
  settingsHelp: '/settings/help',

  // Crisis
  crisis: '/crisis',
  crisisResources: '/crisis/resources',
  crisisChat: '/crisis/chat',
} as const;

export type RouteName = keyof typeof routes;

// Navigation helpers
export const navigateTo = (route: string) => {
  // Implementation will use router.push(route)
  console.log('Navigate to:', route);
};

export const navigateBack = () => {
  // Implementation will use router.back()
  console.log('Navigate back');
};

export const replaceWith = (route: string) => {
  // Implementation will use router.replace(route)
  console.log('Replace with:', route);
};

export default {
  AuthStack,
  OnboardingStack,
  MainStack,
  CrisisStack,
  routes,
  navigateTo,
  navigateBack,
  replaceWith,
};