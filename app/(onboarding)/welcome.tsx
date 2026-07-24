import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuthStore } from '@/store/authStore';
import { useTheme } from '@/hooks/useTheme';
import { Button, Card } from '@/components/ui';
import { space, typography, colors } from '@/theme';

const onboardingSteps = [
  {
    id: 'welcome',
    title: 'ZİHİN KORUYUCU\'ya Hoş Geldiniz',
    description: 'Bağımlılık riskini erken tespit edin, psikolojik dayanıklılığınızı güçlendirin ve destekleyici bir toplulukla yol arkadaş olun.',
    icon: 'shield-outline',
    color: colors.primary[700],
  },
  {
    id: 'language',
    title: 'Dil Seçiniz',
    description: 'Uygulama dilinizi seçin. Daha sonra ayarlardan değiştirebilirsiniz.',
    icon: 'earth',
    color: colors.secondary[500],
  },
  {
    id: 'profile',
    title: 'Profilinizi Oluşturun',
    description: 'Eğitim durumu, yaş aralığı ve ilgi alanlarınızı paylaşarak size özel içerikler alın.',
    icon: 'account',
    color: colors.accent[700],
  },
  {
    id: 'concerns',
    title: 'Odak Alanlarınızı Belirleyin',
    description: 'Hangi konularda destek almak istiyorsunuz? Birden fazla seçebilirsiniz.',
    icon: 'target',
    color: colors.error.main,
  },
  {
    id: 'notifications',
    title: 'Bildirim Tercihleriniz',
    description: 'Günlük kontrol, müdahale hatırlatıcıları ve grup aktiviteleri için bildirim ayarlarını yapın.',
    icon: 'bell-outline',
    color: colors.info.main,
  },
];

export default function WelcomeScreen() {
  const router = useRouter();
  const { completeOnboarding } = useAuthStore();
  const { theme } = useTheme();

  const handleContinue = () => {
    router.push('/(onboarding)/language');
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* Step Indicator */}
        <View style={styles.stepIndicator}>
          {onboardingSteps.map((step, index) => (
            <View key={step.id} style={styles.stepDot}>
              <View style={[styles.dot, index === 0 ? styles.activeDot : {}]} />
              {index < onboardingSteps.length - 1 && <View style={styles.line} />}
            </View>
          ))}
        </View>

        {/* Main Content */}
        <View style={styles.mainContent}>
          <View style={styles.iconContainer}>
            <MaterialCommunityIcons name={onboardingSteps[0].icon as any} size={80} color={onboardingSteps[0].color} />
          </View>

          <Text style={[styles.title, { color: theme.colors.text.primary }]}>
            {onboardingSteps[0].title}
          </Text>

          <Text style={[styles.description, { color: theme.colors.text.secondary }]}>
            {onboardingSteps[0].description}
          </Text>

          {/* Features Preview */}
          <View style={styles.featuresPreview}>
            {onboardingSteps.slice(1).map((step) => (
              <Card key={step.id} variant="outlined" style={styles.featureCard}>
                <View style={styles.featureIcon}>
                  <MaterialCommunityIcons name={step.icon as any} size={28} color={step.color} />
                </View>
                <Text style={[styles.featureTitle, { color: theme.colors.text.primary }]}>
                  {step.title}
                </Text>
              </Card>
            ))}
          </View>
        </View>

        {/* Bottom Action */}
        <View style={styles.bottomSection}>
          <Button
            title="Başlayalım"
            onPress={handleContinue}
            fullWidth
            size="large"
          />

          <TouchableOpacity
            onPress={() => {
              completeOnboarding();
              router.replace('/(tabs)/home');
            }}
            style={styles.skipButton}
          >
            <Text style={[styles.skipText, { color: theme.colors.text.tertiary }]}>
              Şimdilik atla
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface.primary,
  },
  content: {
    flex: 1,
    padding: space.xl,
    justifyContent: 'space-between',
  },
  stepIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space.xxxl,
  },
  stepDot: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.neutral[300],
  },
  activeDot: {
    backgroundColor: colors.primary[700],
    width: 14,
    height: 14,
    borderRadius: 7,
  },
  line: {
    width: 40,
    height: 2,
    backgroundColor: colors.neutral[300],
  },
  mainContent: {
    flex: 1,
    alignItems: 'center',
  },
  iconContainer: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: colors.primary[50],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: space.xl,
  },
  title: {
    ...typography.headlineLarge,
    textAlign: 'center',
    marginBottom: space.md,
  },
  description: {
    ...typography.bodyLarge,
    textAlign: 'center',
    lineHeight: 26,
    marginBottom: space.xxxl,
    paddingHorizontal: space.lg,
  },
  featuresPreview: {
    width: '100%',
    gap: space.md,
    marginBottom: space.xl,
  },
  featureCard: {
    flex: 1,
    padding: space.md,
  },
  featureIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.surface.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: space.sm,
  },
  featureTitle: {
    ...typography.labelMedium,
    textAlign: 'center',
  },
  bottomSection: {
    paddingTop: space.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
  },
  skipButton: {
    alignItems: 'center',
    marginTop: space.md,
    paddingVertical: space.sm,
  },
  skipText: {
    ...typography.labelMedium,
  },
});