import React, { useState } from 'react';
import { View, Text, Alert, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '@/store/authStore';
import { useTheme } from '@/hooks/useTheme';
import { Button, Input, Card } from '@/components/ui';
import { space, typography } from '@/theme';

const registerSchema = z.object({
  email: z.string().email('Geçerli bir e-posta adresi girin'),
  password: z.string().min(6, 'Şifre en az 6 karakter olmalıdır'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Şifreler eşleşmiyor',
  path: ['confirmPassword'],
});

type RegisterForm = z.infer<typeof registerSchema>;

function RegisterScreen() {
  const router = useRouter();
  const { registerWithEmail, isLoading } = useAuthStore();
  const { theme } = useTheme();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    handleSubmit,
    formState: { errors },
    control,
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
  });

  const handleRegister = async (data: RegisterForm) => {
    try {
      await registerWithEmail(data.email, data.password);
      router.replace('/(onboarding)/welcome');
    } catch (error: any) {
      Alert.alert('Kayıt Hatası', error.message || 'Bir hata oluştu');
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: theme.colors.surface.primary }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1, padding: space.xl }}>
        <View style={{ marginTop: space.xxxl, alignItems: 'center', marginBottom: space.xxl }}>
          <View style={styles.logoCircle}>
            <Ionicons name="shield-checkmark" size={48} color={theme.colors.primary[700]} />
          </View>
          <Text style={[typography.displayLarge, { color: theme.colors.primary[700], fontWeight: 'bold', marginTop: space.lg }]}>
            ZİHİN KORUYUCU
          </Text>
        </View>

        <Card style={{ marginBottom: space.lg }}>
          <Text style={[typography.headlineMedium, { color: theme.colors.text.primary, marginBottom: space.md }]}>
            Kayıt Ol
          </Text>
          <Text style={[typography.bodyMedium, { color: theme.colors.text.secondary, marginBottom: space.xl }]}>
            Başlamak için bilgilerinizi girin
          </Text>

          <form onSubmit={handleSubmit(handleRegister)}>
            <Controller
              control={control}
              name="email"
              rules={{ required: true, pattern: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i }}
              render={({ field }) => (
                <Input
                  label="E-posta"
                  placeholder="ornek@email.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoComplete="email"
                  {...field}
                  error={errors.email?.message}
                  style={{ marginBottom: space.md }}
                />
              )}
            />

            <Controller
              control={control}
              name="password"
              rules={{ required: true, minLength: 6 }}
              render={({ field }) => (
                <Input
                  label="Şifre"
                  placeholder="••••••••"
                  secureTextEntry={!showPassword}
                  autoComplete="new-password"
                  {...field}
                  error={errors.password?.message}
                  style={{ marginBottom: space.md }}
                  rightIcon={
                    <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                      <Ionicons name={showPassword ? 'eye-off' : 'eye'} size={22} color={theme.colors.text.tertiary} />
                    </TouchableOpacity>
                  }
                />
              )}
            />

            <Controller
              control={control}
              name="confirmPassword"
              rules={{ required: true }}
              render={({ field }) => (
                <Input
                  label="Şifre Tekrar"
                  placeholder="••••••••"
                  secureTextEntry={!showConfirmPassword}
                  autoComplete="new-password"
                  {...field}
                  error={errors.confirmPassword?.message}
                  style={{ marginBottom: space.xl }}
                  rightIcon={
                    <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                      <Ionicons name={showConfirmPassword ? 'eye-off' : 'eye'} size={22} color={theme.colors.text.tertiary} />
                    </TouchableOpacity>
                  }
                />
              )}
            />

            <Button
              title="Hesap Oluştur"
              onPress={() => {}}
              disabled={isLoading}
              loading={isLoading}
              style={{ marginBottom: space.md }}
            />
          </form>
        </Card>

        <View style={{ flexDirection: 'row', justifyContent: 'center', gap: space.md }}>
          <Text style={[typography.bodyMedium, { color: theme.colors.text.secondary }]}>
            Zaten hesabınız var mı?
          </Text>
          <TouchableOpacity onPress={() => router.replace('/(auth)/login')}>
            <Text style={[typography.labelLarge, { color: theme.colors.primary[700], textDecorationLine: 'underline' }]}>
              Giriş Yap
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default RegisterScreen;