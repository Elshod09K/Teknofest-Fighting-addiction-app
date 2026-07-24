import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '@/store/authStore';
import { useTheme } from '@/hooks/useTheme';
import { Button, Card } from '@/components/ui';
import { space, typography, colors } from '@/theme';

const notificationOptions = [
  {
    key: 'dailyCheckIn',
    label: 'Günlük Kontrol',
    description: 'Her gün ruh halinizi ve isteksizliklerinizi kaydedin',
    default: true,
  },
  {
    key: 'interventionReminders',
    label: 'Müdahale Hatırlatmaları',
    description: 'Size atanan müdahale programlarını tamamlamanız için hatırlatma',
    default: true,
  },
  {
    key: 'circleActivity',
    label: 'Grup Aktiviteleri',
    description: 'Destek gruplarınızdaki yeni mesaj ve aktiviteler',
    default: true,
  },
  {
    key: 'riskAlerts',
    label: 'Risk Uyarıları',
    description: 'Risk seviyeniz arttığında anında uyarı alın',
    default: true,
  },
  {
    key: 'weeklyReport',
    label: 'Haftalık Rapor',
    description: 'Haftalık ilerleme özetinizi her Pazar alın',
    default: true,
  },
];

export default function NotificationsScreen() {
  const router = useRouter();
  const { updateUser } = useAuthStore();
  const { theme } = useTheme();
  const [notifications, setNotifications] = useState<Record<string, boolean>>({});
  const [quietStart, setQuietStart] = useState('22:00');
  const [quietEnd, setQuietEnd] = useState('08:00');

  const toggleNotification = (key: string) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleComplete = () => {
    updateUser({
      notificationSettings: {
        dailyCheckIn: notifications.dailyCheckIn ?? true,
        interventionReminders: notifications.interventionReminders ?? true,
        circleActivity: notifications.circleActivity ?? true,
        riskAlerts: notifications.riskAlerts ?? true,
        weeklyReport: notifications.weeklyReport ?? true,
        quietHoursStart: quietStart,
        quietHoursEnd: quietEnd,
      },
      onboardingCompleted: true,
    });
    router.replace('/(tabs)/home');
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
            Adım 5 / 5
          </Text>
          <Text style={[typography.displayLarge, { color: theme.colors.primary[700], fontWeight: 'bold', marginTop: space.md, textAlign: 'center' }]}>
            Bildirim Ayarları
          </Text>
          <Text style={[typography.bodyMedium, { color: theme.colors.text.secondary, marginTop: space.sm, textAlign: 'center' }]}>
            Hangi bildirimleri almak istersiniz? Sessiz saatler de ayarlayabilirsiniz.
          </Text>
        </View>

        <Card style={{ marginBottom: space.lg }}>
          <Text style={[typography.headlineSmall, { color: theme.colors.text.primary, marginBottom: space.lg }]}>
            Bildirim Tercihleri
          </Text>
          <View style={styles.notificationList}>
            {notificationOptions.map((opt) => (
              <TouchableOpacity
                key={opt.key}
                onPress={() => toggleNotification(opt.key)}
                style={[
                  styles.notificationRow,
                  (notifications[opt.key] ?? opt.default) && styles.notificationRowEnabled,
                ]}
                activeOpacity={0.9}
              >
                <View style={[
                  styles.notificationIcon,
                  { backgroundColor: (notifications[opt.key] ?? opt.default) ? `${colors.primary[700]}20` : '#F5F5F5' },
                ]}>
                  <Ionicons 
                    name={(notifications[opt.key] ?? opt.default) ? 'notifications' : 'notifications-off'} 
                    size={24} 
                    color={(notifications[opt.key] ?? opt.default) ? colors.primary[700] : colors.neutral[400]} 
                  />
                </View>
                <View style={styles.notificationContent}>
                  <Text style={[styles.notificationTitle, { color: theme.colors.text.primary }]}>
                    {opt.label}
                  </Text>
                  <Text style={[styles.notificationDesc, { color: theme.colors.text.secondary }]}>
                    {opt.description}
                  </Text>
                </View>
                <View style={[
                  styles.notificationToggle,
                  { backgroundColor: (notifications[opt.key] ?? opt.default) ? colors.primary[100] : '#F5F5F5' },
                ]}>
                  <View style={[
                    styles.toggleThumb,
                    { 
                      transform: [{ translateX: (notifications[opt.key] ?? opt.default) ? 20 : 0 }],
                      backgroundColor: (notifications[opt.key] ?? opt.default) ? colors.primary[700] : colors.neutral[400],
                    },
                  ]} />
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </Card>

        <Card style={{ marginBottom: space.lg }}>
          <Text style={[typography.headlineSmall, { color: theme.colors.text.primary, marginBottom: space.lg }]}>
            Sessiz Saatler
          </Text>
          <Text style={[typography.bodySmall, { color: theme.colors.text.secondary, marginBottom: space.md }]}>
            Bu saatler arasında bildirim gelmeyecektir (acil durumlar hariç).
          </Text>
          <View style={styles.quietHoursRow}>
            <View style={styles.quietInput}>
              <Text style={[styles.quietLabel, { color: theme.colors.text.secondary }]}>Başlangıç</Text>
              <TouchableOpacity
                onPress={() => { /* Time picker would go here */ }}
                style={styles.timeInput}
              >
                <Text style={[typography.titleMedium, { color: theme.colors.text.primary }]}>{quietStart}</Text>
                <Ionicons name="time" size={20} color={theme.colors.text.tertiary} />
              </TouchableOpacity>
            </View>
            <View style={styles.quietInput}>
              <Text style={[styles.quietLabel, { color: theme.colors.text.secondary }]}>Bitiş</Text>
              <TouchableOpacity
                onPress={() => { /* Time picker would go here */ }}
                style={styles.timeInput}
              >
                <Text style={[typography.titleMedium, { color: theme.colors.text.primary }]}>{quietEnd}</Text>
                <Ionicons name="time" size={20} color={theme.colors.text.tertiary} />
              </TouchableOpacity>
            </View>
          </View>
        </Card>

        <View style={{ marginTop: space.xl }}>
          <Button
            title="Uygulamayı Başlat"
            onPress={handleComplete}
            size="large"
            fullWidth
            style={{ marginBottom: space.md }}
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
  notificationList: {
    gap: space.md,
  },
  notificationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    padding: space.md,
    borderRadius: 12,
    backgroundColor: '#FAFAFA',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  notificationRowEnabled: {
    backgroundColor: '#E8F5E9',
    borderColor: '#C8E6C9',
  },
  notificationIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  notificationContent: {
    flex: 1,
    gap: space.xs,
  },
  notificationTitle: {
    ...typography.labelLarge,
    fontWeight: '600',
  },
  notificationDesc: {
    ...typography.bodySmall,
  },
  notificationToggle: {
    width: 48,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  toggleThumb: {
    width: 24,
    height: 24,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 2,
  },
  quietHoursRow: {
    flexDirection: 'row',
    gap: space.md,
  },
  quietInput: {
    flex: 1,
  },
  quietLabel: {
    ...typography.labelSmall,
    marginBottom: space.xs,
  },
  timeInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: space.md,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: '#FAFAFA',
  },
});