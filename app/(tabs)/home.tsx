import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, RefreshControl, StyleSheet, TouchableOpacity, Platform, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialCommunityIcons, FontAwesome5, AntDesign } from '@expo/vector-icons';
import { useAuthStore } from '@/store/authStore';
import { useRiskStore } from '@/store/riskStore';
import { useInterventionStore } from '@/store/interventionStore';
import { useCircleStore } from '@/store/circleStore';
import { useTheme } from '@/hooks/useTheme';
import { Button, Card, Badge, ProgressRing } from '@/components/ui';
import { RiskLevel, InterventionProgress, DailyCheckIn, PeerCircle } from '@/types';
import { space, typography, colors } from '@/theme';

export default function HomeScreen() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();
  const { riskProfile, loadRiskProfile } = useRiskStore();
  const { todayInterventions, loadTodayInterventions } = useInterventionStore();
  const { userCircles, loadUserCircles } = useCircleStore();
  const { theme } = useTheme();

  const [refreshing, setRefreshing] = React.useState(false);
  const [showWelcome, setShowWelcome] = React.useState(false);

  useEffect(() => {
    const loadData = async () => {
      await Promise.all([
        loadRiskProfile(),
        loadTodayInterventions(),
        loadUserCircles(),
      ]);
    };
    loadData();

    const lastVisit = user?.lastActiveDate;
    const today = new Date().toDateString();
    const lastVisitDate = lastVisit ? new Date(lastVisit).toDateString() : null;
    if (lastVisitDate !== today) {
      setShowWelcome(true);
    }
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await Promise.all([
      loadRiskProfile(),
      loadTodayInterventions(),
      loadUserCircles(),
    ]);
    setRefreshing(false);
  };

  const getRiskColor = (level: RiskLevel) => {
    switch (level) {
      case 'low': return theme.colors.risk.low;
      case 'moderate': return theme.colors.risk.moderate;
      case 'high': return theme.colors.risk.high;
      case 'critical': return theme.colors.risk.critical;
    }
  };

  const getRiskLabel = (level: RiskLevel) => {
    switch (level) {
      case 'low': return 'Düşük Risk';
      case 'moderate': return 'Orta Risk';
      case 'high': return 'Yüksek Risk';
      case 'critical': return 'Kritik Risk';
    }
  };

  const riskLevel = riskProfile?.currentLevel || 'low';
  const riskScore = riskProfile?.score || 0;
  const riskColor = getRiskColor(riskLevel);

  // Dynamic styles that use theme
  const styles = StyleSheet.create({
    content: {
      padding: theme.space.lg,
      paddingBottom: theme.space.xxxl,
    },
    welcomeCard: {
      marginBottom: theme.space.lg,
      backgroundColor: theme.colors.accent[50],
      borderColor: theme.colors.accent[200],
    },
    welcomeContent: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.space.md,
    },
    welcomeIcon: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: theme.colors.accent[100],
      alignItems: 'center',
      justifyContent: 'center',
    },
    welcomeText: { flex: 1 },
    riskCard: {
      marginBottom: theme.space.lg,
    },
    riskHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: theme.space.lg,
    },
    riskBadge: {
      width: 60,
      height: 60,
    },
    riskScoreCenter: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      alignItems: 'center',
      justifyContent: 'center',
    },
    riskFactors: {
      marginBottom: theme.space.lg,
    },
    factorsList: {
      gap: theme.space.sm,
    },
    factorItem: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.space.md,
      padding: theme.space.sm,
      backgroundColor: theme.colors.surface.secondary,
      borderRadius: theme.borderRadius.md,
    },
    factorDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
    },
    riskActions: {
      flexDirection: 'row',
      gap: theme.space.sm,
      paddingTop: theme.space.md,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: theme.colors.border.light,
    },
    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: theme.space.md,
      marginTop: theme.space.xl,
    },
    emptyCard: {
      marginBottom: theme.space.lg,
    },
    emptyState: {
      alignItems: 'center',
      padding: theme.space.xxl,
    },
    interventionsList: {
      gap: theme.space.md,
      marginBottom: theme.space.lg,
    },
    interventionCard: {
      marginBottom: theme.space.md,
    },
    interventionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.space.md,
      marginBottom: theme.space.sm,
    },
    interventionIcon: {
      width: 40,
      height: 40,
      borderRadius: 20,
      alignItems: 'center',
      justifyContent: 'center',
    },
    progressBar: {
      height: 4,
      backgroundColor: theme.colors.surface.tertiary,
      borderRadius: 2,
      overflow: 'hidden',
    },
    progressFill: {
      height: '100%',
      borderRadius: 2,
    },
    quickActionsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: theme.space.md,
      marginBottom: theme.space.xl,
    },
    quickActionCard: {
      width: '48%',
      aspectRatio: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: theme.space.md,
      backgroundColor: theme.colors.surface.primary,
      borderRadius: theme.borderRadius.lg,
      ...theme.shadows.sm,
      borderWidth: 1,
      borderColor: theme.colors.border.light,
    },
    quickActionIcon: {
      width: 56,
      height: 56,
      borderRadius: 28,
      alignItems: 'center',
      justifyContent: 'center',
    },
    statsRow: {
      flexDirection: 'row',
      gap: theme.space.md,
      marginBottom: theme.space.xl,
    },
    statCard: {
      flex: 1,
      alignItems: 'center',
      padding: theme.space.md,
      backgroundColor: theme.colors.surface.primary,
      borderRadius: theme.borderRadius.lg,
      ...theme.shadows.sm,
      borderWidth: 1,
      borderColor: theme.colors.border.light,
    },
    statIcon: {
      width: 44,
      height: 44,
      borderRadius: 22,
      alignItems: 'center',
      justifyContent: 'center',
    },
    crisisCard: {
      marginTop: theme.space.lg,
    },
    crisisContent: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.space.md,
    },
    crisisIcon: {
      width: 48,
      height: 48,
      borderRadius: 24,
      backgroundColor: colors.error.bg,
      alignItems: 'center',
      justifyContent: 'center',
    },
    crisisText: { flex: 1 },
  });

  return (
    <ScrollView
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Welcome Banner */}
      {showWelcome && (
        <Card style={styles.welcomeCard} onPress={() => setShowWelcome(false)}>
          <View style={styles.welcomeContent}>
            <View style={styles.welcomeIcon}>
              <Ionicons name="sunny" size={32} color={theme.colors.accent[500]} />
            </View>
            <View style={styles.welcomeText}>
              <Text style={[typography.titleMedium, { color: theme.colors.text.primary }]}>
                Hoş Geldiniz! 👋
              </Text>
              <Text style={[typography.bodySmall, { color: theme.colors.text.secondary }]}>
                Bugün nasıl hissediyorsunuz? Günlük kontrol yaparak kendinizi takip edin.
              </Text>
            </View>
          </View>
        </Card>
      )}

      {/* Risk Overview Card */}
      <Card style={styles.riskCard}>
        <View style={styles.riskHeader}>
          <View>
            <Text style={[typography.labelMedium, { color: theme.colors.text.tertiary, textTransform: 'uppercase' }]}>
              Güncel Risk Seviyesi
            </Text>
            <Text style={[typography.headlineSmall, { color: riskColor, fontWeight: 'bold' }]}>
              {getRiskLabel(riskLevel)}
            </Text>
          </View>
          <View style={styles.riskBadge}>
            <ProgressRing
              progress={riskScore / 100}
              size={60}
              strokeWidth={6}
              color={riskColor}
              backgroundColor={theme.colors.surface.tertiary}
            >
              <View style={styles.riskScoreCenter}>
                <Text style={[typography.headlineMedium, { color: riskColor, fontWeight: 'bold' }]}>
                  {riskScore}
                </Text>
                <Text style={[typography.labelSmall, { color: theme.colors.text.tertiary }]}>
                  /100
                </Text>
              </View>
            </ProgressRing>
          </View>
        </View>

        {/* Risk Factors */}
        {riskProfile?.factors && riskProfile.factors.length > 0 && (
          <View style={styles.riskFactors}>
            <Text style={[typography.titleSmall, { color: theme.colors.text.primary, marginBottom: theme.space.md }]}>
              Etkileyen Faktörler
            </Text>
            <View style={styles.factorsList}>
              {riskProfile.factors.slice(0, 3).map((factor) => (
                <View key={factor.id} style={styles.factorItem}>
                  <View
                    style={[
                      styles.factorDot,
                      { backgroundColor: factor.value > 0.7 ? theme.colors.error.main : factor.value > 0.4 ? theme.colors.warning.main : theme.colors.success.main }
                    ]}
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={[typography.bodySmall, { color: theme.colors.text.primary }]}>
                      {factor.name}
                    </Text>
                    <Text style={[typography.labelSmall, { color: theme.colors.text.tertiary }]}>
                      {factor.description}
                    </Text>
                  </View>
                  <Badge
                    variant={factor.value > 0.7 ? 'error' : factor.value > 0.4 ? 'warning' : 'success'}
                    size="small"
                  >
                    %{Math.round(factor.value * 100)}
                  </Badge>
                </View>
              ))}
            </View>
          </View>
        )}

        <View style={styles.riskActions}>
          <Button
            title="Detaylı Değerlendirme"
            variant="outline"
            onPress={() => router.push('/risk')}
            style={{ flex: 1, marginRight: theme.space.sm }}
          />
          <Button
            title="Müdahale Öner"
            variant="primary"
            onPress={() => router.push('/interventions')}
            style={{ flex: 1, marginLeft: theme.space.sm }}
          />
        </View>
      </Card>

      {/* Today's Interventions */}
      <View style={styles.sectionHeader}>
        <Text style={[typography.titleMedium, { color: theme.colors.text.primary }]}>
          Bugünkü Müdahaleler
        </Text>
        <TouchableOpacity onPress={() => router.push('/interventions')}>
          <Text style={[typography.labelMedium, { color: theme.colors.primary[700] }]}>
            Tümünü Gör
          </Text>
        </TouchableOpacity>
      </View>

      {todayInterventions.length === 0 ? (
        <Card style={styles.emptyCard}>
          <View style={styles.emptyState}>
            <MaterialCommunityIcons
              name="calendar-check-outline"
              size={48}
              color={theme.colors.text.tertiary}
            />
            <Text style={[typography.bodyMedium, { color: theme.colors.text.secondary, marginTop: theme.space.md, textAlign: 'center' }]}>
              Bugün için planlanmış müdahale yok
            </Text>
            <Text style={[typography.bodySmall, { color: theme.colors.text.tertiary, textAlign: 'center', marginTop: theme.space.xs }]}>
              Risk değerlendirmesi yaparak size özel öneriler alın
            </Text>
            <Button
              title="Değerlendirme Yap"
              variant="primary"
              onPress={() => router.push('/risk')}
              style={{ marginTop: theme.space.lg, width: '100%' }}
            />
          </View>
        </Card>
      ) : (
        <View style={styles.interventionsList}>
          {todayInterventions.slice(0, 3).map((progress) => (
            <InterventionCard
              key={progress.interventionId}
              progress={progress}
              onPress={() => router.push(`/interventions/${progress.interventionId}`)}
            />
          ))}
        </View>
      )}

      {/* Quick Actions */}
      <View style={styles.sectionHeader}>
        <Text style={[typography.titleMedium, { color: theme.colors.text.primary }]}>
          Hızlı Erişim
        </Text>
      </View>

      <View style={styles.quickActionsGrid}>
        <QuickActionCard
          icon="chat-outline"
          iconFamily="Ionicons"
          title="Destek Grupları"
          subtitle={`${userCircles.length} gruba üye`}
          color={theme.colors.primary[700]}
          onPress={() => router.push('/circles')}
        />
        <QuickActionCard
          icon="map-marker"
          iconFamily="MaterialCommunityIcons"
          title="Yakındaki YEDAM"
          subtitle="En yakın merkezi bul"
          color={theme.colors.secondary[500]}
          onPress={() => router.push('/yedam')}
        />
        <QuickActionCard
          icon="pulse"
          iconFamily="FontAwesome5"
          title="Acil Durum"
          subtitle="7/24 destek hatları"
          color={theme.colors.error.main}
          onPress={() => router.push('/crisis')}
        />
        <QuickActionCard
          icon="calendar-check"
          iconFamily="Ionicons"
          title="Günlük Kontrol"
          subtitle="Ruh halinizi kaydedin"
          color={theme.colors.accent[700]}
          onPress={() => router.push('/checkin')}
        />
      </View>

      {/* Progress & Stats */}
      <View style={styles.sectionHeader}>
        <Text style={[typography.titleMedium, { color: theme.colors.text.primary }]}>
          İlerlemeniz
        </Text>
      </View>

      <View style={styles.statsRow}>
        <StatCard
          icon="flame"
          iconFamily="Ionicons"
          value={user?.streakDays || 0}
          label="Günlük Seri"
          color={theme.colors.accent[500]}
        />
        <StatCard
          icon="check-circle"
          iconFamily="Ionicons"
          value={user?.totalInterventionsCompleted || 0}
          label="Tamamlanan"
          color={theme.colors.success.main}
        />
        <StatCard
          icon="heart"
          iconFamily="Ionicons"
          value={userCircles.length}
          label="Destek Grupları"
          color={theme.colors.error.main}
        />
        <StatCard
          icon="shield-check"
          iconFamily="MaterialCommunityIcons"
          value={riskProfile?.assessmentHistory?.length || 0}
          label="Değerlendirme"
          color={theme.colors.info.main}
        />
      </View>

      {/* Crisis Resources - Always visible at bottom */}
      <Card style={styles.crisisCard} variant="outlined">
        <View style={styles.crisisContent}>
          <View style={styles.crisisIcon}>
            <AntDesign name="Safety" size={28} color={theme.colors.error.main} />
          </View>
          <View style={styles.crisisText}>
            <Text style={[typography.titleSmall, { color: theme.colors.error.main, fontWeight: 'bold' }]}>
              Acil Yardım Gerekli mi?
            </Text>
            <Text style={[typography.bodySmall, { color: theme.colors.text.secondary }]}>
              7/24 ücretsiz ve gizli destek hatları
            </Text>
          </View>
          <Button
            title="Acil Kaynaklar"
            variant="outline"
            color="error"
            size="small"
            onPress={() => router.push('/crisis')}
          />
        </View>
      </Card>
    </ScrollView>
  );
}

// ============================================
// SUB COMPONENTS
// ============================================

interface InterventionCardProps {
  progress: InterventionProgress;
  onPress: () => void;
}

function InterventionCard({ progress, onPress }: InterventionCardProps) {
  const { theme } = useTheme();

  return (
    <Card style={styles.interventionCard} onPress={onPress}>
      <View style={styles.interventionHeader}>
        <View style={[styles.interventionIcon, { backgroundColor: theme.colors.primary[100] }]}>
          <Ionicons name="heart" size={20} color={theme.colors.primary[700]} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[typography.bodyMedium, { color: theme.colors.text.primary, fontWeight: '600' }]}>
            Müdahale
          </Text>
          <Text style={[typography.labelSmall, { color: theme.colors.text.tertiary }]}>
            %{progress.completedSteps || 0} adım tamamlandı
          </Text>
        </View>
        <Badge
          variant={progress.status === 'completed' ? 'success' : 'info'}
          size="small"
        >
          {progress.status === 'completed' ? 'Tamamlandı' : 'Devam Ediyor'}
        </Badge>
      </View>
      <View style={styles.progressBar}>
        <View
          style={[
            styles.progressFill,
            { width: `${((progress.completedSteps || 0) / 1) * 100}%`, backgroundColor: theme.colors.primary[700] }
          ]}
        />
      </View>
    </Card>
  );
}

interface QuickActionCardProps {
  icon: string;
  iconFamily: 'Ionicons' | 'MaterialCommunityIcons' | 'FontAwesome5' | 'AntDesign';
  title: string;
  subtitle: string;
  color: string;
  onPress: () => void;
}

function QuickActionCard({ icon, iconFamily, title, subtitle, color, onPress }: QuickActionCardProps) {
  const { theme } = useTheme();
  const IconComponent = { Ionicons, MaterialCommunityIcons, FontAwesome5, AntDesign }[iconFamily];

  return (
    <TouchableOpacity onPress={onPress} style={styles.quickActionCard} activeOpacity={0.8}>
      <View style={[styles.quickActionIcon, { backgroundColor: `${color}20` }]}>
        <IconComponent name={icon} size={24} color={color} />
      </View>
      <Text style={[typography.labelMedium, { color: theme.colors.text.primary, fontWeight: '600', marginTop: theme.space.sm }]}>
        {title}
      </Text>
      <Text style={[typography.labelSmall, { color: theme.colors.text.tertiary, marginTop: theme.space.xs }]}>
        {subtitle}
      </Text>
    </TouchableOpacity>
  );
}

interface StatCardProps {
  icon: string;
  iconFamily: 'Ionicons' | 'MaterialCommunityIcons' | 'FontAwesome5' | 'AntDesign';
  value: number;
  label: string;
  color: string;
}

function StatCard({ icon, iconFamily, value, label, color }: StatCardProps) {
  const { theme } = useTheme();
  const IconComponent = { Ionicons, MaterialCommunityIcons, FontAwesome5, AntDesign }[iconFamily];

  return (
    <View style={styles.statCard}>
      <View style={[styles.statIcon, { backgroundColor: `${color}20` }]}>
        <IconComponent name={icon} size={20} color={color} />
      </View>
      <Text style={[typography.headlineSmall, { color: theme.colors.text.primary, fontWeight: 'bold', marginTop: theme.space.sm }]}>
        {value}
      </Text>
      <Text style={[typography.labelSmall, { color: theme.colors.text.tertiary }]}>
        {label}
      </Text>
    </View>
  );
}

// ============================================
// STYLES
// ============================================

const styles = StyleSheet.create({
  content: {
    padding: 16,
    paddingBottom: 64,
  },
  welcomeCard: {
    marginBottom: 16,
    backgroundColor: '#FFF8E1',
    borderColor: '#FFE082',
  },
  welcomeContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  welcomeIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFE082',
    alignItems: 'center',
    justifyContent: 'center',
  },
  welcomeText: { flex: 1 },
  riskCard: {
    marginBottom: 16,
  },
  riskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  riskBadge: {
    width: 60,
    height: 60,
  },
  riskScoreCenter: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  riskFactors: {
    marginBottom: 16,
  },
  factorsList: {
    gap: 8,
  },
  factorItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 8,
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
  },
  factorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  riskActions: {
    flexDirection: 'row',
    gap: 8,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#E0E0E0',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 24,
  },
  emptyCard: {
    marginBottom: 16,
  },
  emptyState: {
    alignItems: 'center',
    padding: 32,
  },
  interventionsList: {
    gap: 12,
    marginBottom: 16,
  },
  interventionCard: {
    marginBottom: 12,
  },
  interventionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  interventionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressBar: {
    height: 4,
    backgroundColor: '#F5F5F5',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  quickActionCard: {
    width: '48%',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  statIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
});