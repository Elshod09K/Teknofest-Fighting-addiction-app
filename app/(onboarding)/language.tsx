import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuthStore } from '@/store/authStore';
import { useTheme } from '@/hooks/useTheme';
import { Button, Card } from '@/components/ui';
import { space, typography } from '@/theme';

export default function LanguageScreen() {
  const router = useRouter();
  const { updateLanguage, completeOnboarding } = useAuthStore();
  const { theme } = useTheme();

  const languages = [
    { code: 'tr', name: 'Türkçe', nativeName: 'Türkçe', flag: '🇹🇷' },
    { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
  ];

  const handleLanguageSelect = (code: string) => {
    updateLanguage(code as 'tr' | 'en');
    router.push('/(onboarding)/profile');
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: theme.colors.surface.primary }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: space.xl }}>
        <View style={{ alignItems: 'center', marginBottom: space.xxxl, marginTop: space.xl }}>
          <Text style={[typography.labelLarge, { color: theme.colors.text.tertiary, textTransform: 'uppercase' }]}>
            Adım 2 / 5
          </Text>
          <Text style={[typography.displayLarge, { color: theme.colors.primary[700], fontWeight: 'bold', marginTop: space.md, textAlign: 'center' }]}>
            Dil Seçiniz
          </Text>
          <Text style={[typography.bodyMedium, { color: theme.colors.text.secondary, marginTop: space.sm, textAlign: 'center' }]}>
            Uygulama dilinizi seçin. Daha sonra ayarlardan değiştirebilirsiniz.
          </Text>
        </View>

        <View style={styles.languageGrid}>
          {languages.map((lang) => (
            <TouchableOpacity
              key={lang.code}
              onPress={() => handleLanguageSelect(lang.code)}
              style={styles.languageCard}
              activeOpacity={0.8}
            >
              <Text style={styles.languageFlag}>{lang.flag}</Text>
              <Text style={[styles.languageName, { color: theme.colors.text.primary }]}>{lang.nativeName}</Text>
              <Text style={[styles.languageCode, { color: theme.colors.text.tertiary }]}>{lang.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ marginTop: space.xl, alignItems: 'center' }}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={{ padding: space.md }}
          >
            <Text style={[typography.labelMedium, { color: theme.colors.text.tertiary }]}>← Geri</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  languageGrid: {
    flexDirection: 'row',
    gap: space.md,
    marginBottom: space.xl,
  },
  languageCard: {
    flex: 1,
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: space.lg,
    backgroundColor: '#FAFAFA',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#E0E0E0',
  },
  languageFlag: {
    fontSize: 48,
    marginBottom: space.sm,
  },
  languageName: {
    ...typography.headlineSmall,
    fontWeight: '600',
    marginBottom: space.xs,
  },
  languageCode: {
    ...typography.bodySmall,
  },
});