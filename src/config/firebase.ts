// ZİHİN KORUYUCU - Firebase Configuration
import { initializeApp, getApps, FirebaseApp } from '@react-native-firebase/app';
import firestore from '@react-native-firebase/firestore';
import auth from '@react-native-firebase/auth';
import storage from '@react-native-firebase/storage';
import messaging from '@react-native-firebase/messaging';
import { Platform } from 'react-native';

// Firebase config - Replace with your actual config from Firebase Console
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY || 'YOUR_API_KEY',
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || 'YOUR_PROJECT.firebaseapp.com',
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || 'YOUR_PROJECT_ID',
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET || 'YOUR_PROJECT.appspot.com',
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || 'YOUR_SENDER_ID',
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID || 'YOUR_APP_ID',
  measurementId: process.env.EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID || 'YOUR_MEASUREMENT_ID',
};

// Initialize Firebase
let app: any;
if (getApps().length === 0) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

// Configure Firestore
const db = firestore();
db.settings({
  cacheSizeBytes: firestore.CACHE_SIZE_UNLIMITED,
});

// Enable offline persistence (only on native platforms)
if (Platform.OS !== 'web') {
  (firestore as any).enablePersistence({ synchronizeTabs: true }).catch((error: any) => {
    if (error.code === 'failed-precondition') {
      console.warn('Multiple tabs open, persistence can only be enabled in one tab at a time.');
    } else if (error.code === 'unimplemented') {
      console.warn('Current platform does not support offline persistence');
    } else {
      console.error('Offline persistence error:', error);
    }
  });
}

// Collection references
export const collections = {
  users: 'users',
  riskProfiles: 'riskProfiles',
  interventions: 'interventions',
  interventionProgress: 'interventionProgress',
  dailyCheckIns: 'dailyCheckIns',
  circles: 'circles',
  circleMemberships: 'circleMemberships',
  circlePosts: 'circlePosts',
  yedamCenters: 'yedamCenters',
  crisisResources: 'crisisResources',
  badges: 'badges',
  userBadges: 'userBadges',
  analytics: 'analytics',
  mlModels: 'mlModels',
} as const;

// Helper functions for document/collection references
export const getUserDoc = (userId: string) => db.collection(collections.users).doc(userId);
export const getRiskProfileDoc = (userId: string) => db.collection(collections.riskProfiles).doc(userId);
export const getInterventionsCol = () => db.collection(collections.interventions);
export const getUserInterventionsCol = (userId: string) => db.collection(collections.users).doc(userId).collection('interventions');
export const getDailyCheckInsCol = (userId: string) => db.collection(collections.users).doc(userId).collection(collections.dailyCheckIns);
export const getCirclesCol = () => db.collection(collections.circles);
export const getCircleMembershipsCol = (userId: string) => db.collection(collections.users).doc(userId).collection('circleMemberships');
export const getYedamCentersCol = () => db.collection(collections.yedamCenters);
export const getBadgesCol = () => db.collection(collections.badges);
export const getUserBadgesCol = (userId: string) => db.collection(collections.users).doc(userId).collection('badges');

// Export Firebase services
export { db, auth, storage, messaging };
export default app;