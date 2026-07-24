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

const loginSchema = z.object({
  email: z.string().email('Geçerli bir e-posta adresi girin'),
  password: z.string().min(6, 'Şifre en az 6 karakter olmalıdır'),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function LoginScreen() {
  const router = useRouter();
  const { signInWithEmail, loginAnonymously, isLoading } = useAuthStore();
  const { theme } = useTheme();
  const [showPassword, setShowPassword] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const handleLogin = async (data: LoginForm) => {
    try {
      await signInWithEmail(data.email, data.password);
      router.replace('/(tabs)/home');
    } catch (error: any) {
      Alert.alert('Giriş Hatası', error.message || 'Bir hata oluştu');
    }
  };

  const handleAnonymousLogin = async () => {
    try {
      await loginAnonymously();
      router.replace('/(onboarding)/welcome');
    } catch (error: any) {
      Alert.alert('Hata', error.message || 'Misafir girişi yapılamadı');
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
          <Text style={[typography.bodyLarge, { color: theme.colors.text.secondary, marginTop: space.sm, textAlign: 'center' }]}>
            Bağımlılıkla Mücadelede Teknolojik Uygulamalar
          </Text>
        </View>

        <Card style={{ marginBottom: space.lg }}>
          <Text style={[typography.headlineMedium, { color: theme.colors.text.primary, marginBottom: space.md }]}>
            Giriş Yap
          </Text>
          <Text style={[typography.bodyMedium, { color: theme.colors.text.secondary, marginBottom: space.xl }]}>
            Hesabınıza erişmek için bilgilerinizi girin
          </Text>

          <form onSubmit={handleSubmit(handleLogin)}>
            <Controller
              control={control}
              name="email"
              rules={{ required: 'E-posta zorunludur', pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: 'Geçerli bir e-posta adresi girin' } }}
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
              rules={{ required: 'Şifre zorunludur', minLength: { value: 6, message: 'Şifre en az 6 karakter olmalıdır' } }}
              render={({ field }) => (
                <Input
                  label="Şifre"
                  placeholder="••••••••"
                  secureTextEntry={!showPassword}
                  autoComplete="password"
                  {...field}
                  error={errors.password?.message}
                  style={{ marginBottom: space.xl }}
                  rightIcon={
                    <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                      <Ionicons name={showPassword ? 'eye-off' : 'eye'} size={22} color={theme.colors.text.tertiary} />
                    </TouchableOpacity>
                  }
                />
              )}
            />

            <Button
              title="Giriş Yap"
              onPress={() => {}}
              disabled={isLoading}
              loading={isLoading}
              style={{ marginBottom: space.md }}
            />
          </form>
        </Card>

        <View style={{ flexDirection: 'row', justifyContent: 'center', gap: space.md, marginBottom: space.lg }}>
          <Text style={[typography.bodyMedium, { color: theme.colors.text.tertiary }]}>
            Hesabınız yok mu?
          </Text>
          <TouchableOpacity onPress={() => router.push('/(auth)/register')}>
            <Text style={[typography.labelLarge, { color: theme.colors.primary[700], textDecorationLine: 'underline' }]}>
              Kayıt Ol
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          onPress={() => router.push('/(auth)/forgot-password')}
          style={{ alignItems: 'center', marginBottom: space.xl }}
        >
          <Text style={[typography.labelMedium, { color: theme.colors.text.tertiary }]}>
            Şifremi Unuttum
          </Text>
        </TouchableOpacity>

        <View style={{ marginTop: space.xl, paddingTop: space.lg, borderTopWidth: 1, borderTopColor: theme.colors.border.light }}>
          <TouchableOpacity
            onPress={handleAnonymousLogin}
            style={{ alignItems: 'center' }}
          >
            <Text style={[typography.labelLarge, { color: theme.colors.primary[700] }]}>
              Misafir Olarak Devam Et
            </Text>
            <Text style={[typography.bodySmall, { color: theme.colors.text.tertiary, marginTop: space.xs }]}>
              Verileriniz cihazınızda saklanır, hesap oluşturulmaz
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  logoCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
  },
});