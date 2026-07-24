import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '@/store/authStore';
import { useTheme } from '@/hooks/useTheme';
import { space, typography } from '@/theme';

export default function SplashScreen() {
  const router = useRouter();
  const { initializeAuth, isAuthenticated, isOnboardingComplete } = useAuthStore();
  const { theme } = useTheme();

  React.useEffect(() => {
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
        <Text style={[styles.logoText, { color: theme.colors.primary[700] }]}>
          ZİHİN KORUYUCU
        </Text>
        <Text style={[styles.tagline, { color: theme.colors.text.secondary }]}>
          Bağımlılıkla Mücadelede Teknolojik Uygulamalar
        </Text>
      </View>
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.primary[700]} />
        <Text style={[styles.loadingText, { color: theme.colors.text.tertiary, marginTop: space.md }]}>
          Yükleniyor...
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
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 48,
  },
  logoText: {
    ...typography.displayLarge,
    fontWeight: 'bold',
  },
  tagline: {
    ...typography.bodyMedium,
    marginTop: 8,
    textAlign: 'center',
  },
  loadingContainer: {
    alignItems: 'center',
  },
  loadingText: {
    ...typography.bodyMedium,
  },
});