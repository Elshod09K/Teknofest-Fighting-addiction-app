import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuthStore } from '@/store/authStore';
import { useTheme } from '@/hooks/useTheme';
import { Button, Card } from '@/components/ui';
import { space, typography, colors } from '@/theme';
import { AddictionType } from '@/types';

const concernOptions: { 
  value: AddictionType; 
  label: string; 
  description: string;
  icon: string;
  iconFamily: 'Ionicons' | 'MaterialCommunityIcons';
  color: string;
}[] = [
  {
    value: 'digital_social_media',
    label: 'Sosyal Medya Bağımlılığı',
    description: 'Instagram, TikTok, Twitter gibi platformlarda aşırı zaman geçirme',
    icon: 'logo-instagram',
    iconFamily: 'Ionicons',
    color: colors.error.main,
  },
  {
    value: 'digital_gaming',
    label: 'Oyun Bağımlılığı',
    description: 'Mobil, bilgisayar veya konsol oyunlarında kontrolsüz oynama',
    icon: 'controller-classic',
    iconFamily: 'MaterialCommunityIcons',
    color: colors.accent[700],
  },
  {
    value: 'substance',
    label: 'Madde Bağımlılığı',
    description: 'Uyuşturucu, ilaç veya volatile madde kullanımı',
    icon: 'pill',
    iconFamily: 'MaterialCommunityIcons',
    color: colors.error.main,
  },
  {
    value: 'alcohol',
    label: 'Alkol Bağımlılığı',
    description: 'Düzenli ve kontrolsüz alkol tüketimi',
    icon: 'wine',
    iconFamily: 'MaterialCommunityIcons',
    color: colors.accent[500],
  },
  {
    value: 'tobacco',
    label: 'Tütün / Sigara',
    description: 'Sigara, e-sigara veya tütün ürünleri kullanımı',
    icon: 'smoking',
    iconFamily: 'MaterialCommunityIcons',
    color: colors.neutral[600],
  },
  {
    value: 'gambling',
    label: 'Kumar Bağımlılığı',
    description: 'Online bahis, casino, piyango gibi kumar oyunları',
    icon: 'dice-6',
    iconFamily: 'MaterialCommunityIcons',
    color: colors.secondary[500],
  },
];

export default function ConcernsScreen() {
  const router = useRouter();
  const { updateUser } = useAuthStore();
  const { theme } = useTheme();
  const [selectedConcerns, setSelectedConcerns] = useState<AddictionType[]>([]);

  const toggleConcern = (concern: AddictionType) => {
    setSelectedConcerns(prev => 
      prev.includes(concern) 
        ? prev.filter(c => c !== concern)
        : [...prev, concern]
    );
  };

  const handleContinue = () => {
    if (selectedConcerns.length === 0) return;
    updateUser({ primaryConcerns: selectedConcerns });
    router.push('/(onboarding)/notifications');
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
            Adım 4 / 5
          </Text>
          <Text style={[typography.displayLarge, { color: theme.colors.primary[700], fontWeight: 'bold', marginTop: space.md, textAlign: 'center' }]}>
            Odak Alanlarınız
          </Text>
          <Text style={[typography.bodyMedium, { color: theme.colors.text.secondary, marginTop: space.sm, textAlign: 'center' }]}>
            Hangi konularda destek almak istiyorsunuz? Birden fazla seçebilirsiniz.
          </Text>
        </View>

        <View style={styles.concernGrid}>
          {concernOptions.map((concern) => (
            <TouchableOpacity
              key={concern.value}
              onPress={() => toggleConcern(concern.value)}
              style={[
                styles.concernCard,
                selectedConcerns.includes(concern.value) && styles.concernCardSelected,
              ]}
              activeOpacity={0.85}
            >
              <View style={[
                styles.concernIcon,
                { backgroundColor: `${concern.color}20` },
              ]}>
                {concern.iconFamily === 'Ionicons' ? (
                  <Ionicons name={concern.icon as any} size={28} color={concern.color} />
                ) : (
                  <MaterialCommunityIcons name={concern.icon as any} size={28} color={concern.color} />
                )}
              </View>
              <Text style={[styles.concernTitle, { color: theme.colors.text.primary }]}>
                {concern.label}
              </Text>
              <Text style={[styles.concernDesc, { color: theme.colors.text.secondary }]}>
                {concern.description}
              </Text>
              {selectedConcerns.includes(concern.value) && (
                <View style={styles.checkBadge}>
                  <Ionicons name="checkmark-circle-outline" size={20} color={theme.colors.primary[700]} />
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ flexDirection: 'row', gap: space.md, marginTop: space.xl }}>
          <Button
            title="Atla"
            variant="ghost"
            onPress={() => router.push('/(onboarding)/notifications')}
            style={{ flex: 1 }}
          />
          <Button
            title={selectedConcerns.length > 0 ? `Devam Et (${selectedConcerns.length})` : 'Devam Et'}
            onPress={handleContinue}
            disabled={selectedConcerns.length === 0}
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
  concernGrid: {
    gap: space.md,
  },
  concernCard: {
    padding: space.md,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: '#FAFAFA',
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space.md,
    position: 'relative',
  },
  concernCardSelected: {
    borderColor: '#388E3C',
    borderWidth: 2,
    backgroundColor: '#E8F5E9',
  },
  concernIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  concernTitle: {
    ...typography.labelLarge,
    fontWeight: '600',
    marginBottom: space.xs,
  },
  concernDesc: {
    ...typography.bodySmall,
    flex: 1,
    marginTop: space.xs,
  },
  checkBadge: {
    position: 'absolute',
    top: space.sm,
    right: space.sm,
    backgroundColor: '#C8E6C9',
    borderRadius: 12,
    padding: 2,
  },
});