import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, Image, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuthStore } from '@/store/authStore';
import { useTheme } from '@/hooks/useTheme';
import { Button, Input, Card } from '@/components/ui';
import { space, typography, colors } from '@/theme';
import { EducationLevel } from '@/types';

const educationOptions: { value: EducationLevel; label: string; description: string }[] = [
  { value: 'high_school', label: 'Lise / Açık Lise', description: 'Lise veya dengi okul' },
  { value: 'associate', label: 'Önlisans', description: '2 yıllık yükseköğretim' },
  { value: 'bachelor', label: 'Lisans', description: '4 yıllık üniversite eğitimi' },
  { value: 'master', label: 'Yüksek Lisans', description: 'Lisans üzeri eğitim' },
  { value: 'phd', label: 'Doktora', description: 'Doktora veya üstü eğitim' },
];

const ageOptions = [
  { value: '14-17', label: '14 - 17 Yaş', description: 'Ergenlik dönemi' },
  { value: '18-24', label: '18 - 24 Yaş', description: 'Genç yetişkin dönemi' },
  { value: '25-30', label: '25 - 30 Yaş', description: 'Yetişkinlik başlangıcı' },
];

export default function ProfileScreen() {
  const router = useRouter();
  const { updateUser } = useAuthStore();
  const { theme } = useTheme();
  const [education, setEducation] = useState<EducationLevel | ''>('');
  const [ageRange, setAgeRange] = useState<'14-17' | '18-24' | '25-30' | ''>('');
  const [nickname, setNickname] = useState('');

  const handleContinue = () => {
    if (!education || !ageRange || !nickname.trim()) return;
    updateUser({
      educationLevel: education as EducationLevel,
      ageRange,
    });
    // Save nickname locally for display purposes
    router.push('/(onboarding)/concerns');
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
            Adım 3 / 5
          </Text>
          <Text style={[typography.displayLarge, { color: theme.colors.primary[700], fontWeight: 'bold', marginTop: space.md, textAlign: 'center' }]}>
            Profil Bilgileriniz
          </Text>
          <Text style={[typography.bodyMedium, { color: theme.colors.text.secondary, marginTop: space.sm, textAlign: 'center' }]}>
            Size özel içerikler sunabilmemiz için bilgilerinizi girin
          </Text>
        </View>

        <Card style={{ marginBottom: space.lg }}>
          <Text style={[typography.headlineSmall, { color: theme.colors.text.primary, marginBottom: space.lg }]}>
            Takma Adınız
          </Text>
          <Text style={[typography.bodySmall, { color: theme.colors.text.secondary, marginBottom: space.md }]}>
            Destek gruplarında görünecek anonim isminiz (gerçek isminiz kullanılmaz)
          </Text>
          <Input
            label="Takma Ad"
            placeholder="Örn: GüçlüYolcu42"
            value={nickname}
            onChangeText={setNickname}
            autoCapitalize="words"
            style={{ marginBottom: space.md }}
            helperText="En az 3 karakter, sadece siz ve grup üyeleri görür"
          />
        </Card>

        <Card style={{ marginBottom: space.lg }}>
          <Text style={[typography.headlineSmall, { color: theme.colors.text.primary, marginBottom: space.lg }]}>
            Eğitim Durumu
          </Text>
          <View style={styles.optionGrid}>
            {educationOptions.map((opt) => (
              <TouchableOpacity
                key={opt.value}
                onPress={() => setEducation(opt.value)}
                style={[
                  styles.optionCard,
                  education === opt.value && styles.optionCardSelected,
                ]}
                activeOpacity={0.85}
              >
                <Text style={[styles.optionTitle, { color: theme.colors.text.primary }]}>
                  {opt.label}
                </Text>
                <Text style={[styles.optionDesc, { color: theme.colors.text.secondary }]}>
                  {opt.description}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        <Card style={{ marginBottom: space.lg }}>
          <Text style={[typography.headlineSmall, { color: theme.colors.text.primary, marginBottom: space.lg }]}>
            Yaş Aralığınız
          </Text>
          <View style={styles.optionGrid}>
            {ageOptions.map((opt) => (
              <TouchableOpacity
                key={opt.value}
                onPress={() => setAgeRange(opt.value as '14-17' | '18-24' | '25-30')}
                style={[
                  styles.optionCard,
                  ageRange === opt.value && styles.optionCardSelected,
                ]}
                activeOpacity={0.85}
              >
                <Text style={[styles.optionTitle, { color: theme.colors.text.primary }]}>
                  {opt.label}
                </Text>
                <Text style={[styles.optionDesc, { color: theme.colors.text.secondary }]}>
                  {opt.description}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        <View style={{ flexDirection: 'row', gap: space.md, marginTop: space.xl }}>
          <Button
            title="Atla"
            variant="ghost"
            onPress={() => router.push('/(onboarding)/concerns')}
            style={{ flex: 1 }}
          />
          <Button
            title="Devam Et"
            onPress={handleContinue}
            disabled={!education || !ageRange || !nickname.trim()}
            style={{ flex: 1 }}
          />
        </View>

        <TouchableOpacity
          onPress={() => router.back()}
          style={{ marginTop: space.lg, alignItems: 'center' }}
        >
          <Text style={[typography.labelMedium, { color: theme.colors.text.tertiary }]}>← Geri</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  optionGrid: {
    gap: space.md,
  },
  optionCard: {
    flex: 1,
    padding: space.md,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: '#FAFAFA',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 100,
  },
  optionCardSelected: {
    borderColor: colors.primary[700],
    borderWidth: 2,
    backgroundColor: colors.primary[50],
  },
  optionTitle: {
    ...typography.labelLarge,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: space.xs,
  },
  optionDesc: {
    ...typography.bodySmall,
    textAlign: 'center',
    color: colors.text.secondary,
  },
});