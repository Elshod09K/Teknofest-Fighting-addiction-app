import React, { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '@/store/authStore';
import { useTheme } from '@/hooks/useTheme';
import { Ionicons } from '@expo/vector-icons';
import { space, typography, colors } from '@/theme';

export default function SplashScreen() {
  const router = useRouter();
  const { initializeAuth, isAuthenticated, isOnboardingComplete } = useAuthStore();
  const { theme } = useTheme();

  useEffect(() => {
    const init = async () => {
      await initializeAuth();
      if (isAuthenticated) {
        if (isOnboardingComplete) {
          router.replace('/(tabs)/home');
        } else {
          router.replace('/(onboarding)/welcome');
        }
      } else {
        router.replace('/(auth)/login');
      }
    };
    init();
  }, [initializeAuth, isAuthenticated, isOnboardingComplete, router]);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surface.primary }]}>
      <View style={styles.logoContainer}>
        <View style={styles.logoCircle}>
          <Ionicons name="shield-checkmark" size={64} color={theme.colors.primary[700]} />
        </View>
        <Text style={[styles.logoText, { color: theme.colors.primary[700] }]}>
          ZİHİN KORUYUCU
        </Text>
        <Text style={[styles.tagline, { color: theme.colors.text.secondary }]}>
          Bağımlılıkla Mücadelede Teknolojik Uygulamalar
        </Text>
        <Text style={[styles.subtitle, { color: theme.colors.text.tertiary }]}>
          TEKNOFEST 2026
        </Text>
      </View>
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary[700]} />
        <Text style={[styles.loadingText, { color: theme.colors.text.tertiary, marginTop: space.md }]}>
          Uygulama hazırlanıyor...
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: space.xl,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: space.xxxl,
  },
  logoCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: colors.primary[50],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: space.lg,
  },
  logoText: {
    ...typography.displayLarge,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  tagline: {
    ...typography.bodyMedium,
    marginTop: space.sm,
    textAlign: 'center',
    paddingHorizontal: space.xl,
  },
  subtitle: {
    ...typography.labelLarge,
    marginTop: space.xs,
    textAlign: 'center',
  },
  loadingContainer: {
    alignItems: 'center',
  },
  loadingText: {
    ...typography.bodyMedium,
  },
});