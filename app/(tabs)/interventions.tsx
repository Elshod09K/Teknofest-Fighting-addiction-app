import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialCommunityIcons, FontAwesome5, AntDesign } from '@expo/vector-icons';
import { useAuthStore } from '@/store/authStore';
import { useInterventionStore } from '@/store/interventionStore';
import { useTheme } from '@/hooks/useTheme';
import { Button, Card, Badge, Input } from '@/components/ui';
import { Intervention, InterventionProgress } from '@/types';
import { space, typography, colors } from '@/theme';

const INTERVENTION_CATEGORIES = [
  { id: 'all', label: 'Tümü', icon: 'apps' as const },
  { id: 'cbt', label: 'BDBT', icon: 'brain' as const },
  { id: 'mindfulness', label: 'Farkındalık', icon: 'leaf' as const },
  { id: 'motivational', label: 'Motivasyonel', icon: 'flash' as const },
  { id: 'psychoeducation', label: 'Psikoeğitim', icon: 'book' as const },
  { id: 'behavioral', label: 'Davranışsal', icon: 'walk' as const },
  { id: 'crisis', label: 'Acil', icon: 'alert-circle' as const },
] as const;

const MOCK_INTERVENTIONS = [
  {
    id: 'cbt-thought-record',
    type: 'cbt' as const,
    addictionTypes: ['substance', 'digital_gaming', 'digital_social_media', 'gambling', 'alcohol', 'tobacco'] as const,
    title: 'Düşünce Kayıt Defteri',
    description: 'Olumsuz otomatik düşünceleri belirleyin, sorgulayın ve daha dengeli düşüncelerle değiştirin.',
    content: { steps: [] },
    durationMinutes: 15,
    difficulty: 2,
    tags: ['bdbt', 'bilişsel', 'düşünce'],
    isEmergency: false,
    metadata: { evidenceBase: [], targetEmotions: [], contraindications: [], culturalAdaptations: {}, version: 1, lastReviewed: new Date(), reviewerId: '' },
  },
  {
    id: 'mindfulness-breathing',
    type: 'mindfulness' as const,
    addictionTypes: ['substance', 'digital_gaming', 'digital_social_media', 'gambling', 'alcohol', 'tobacco'] as const,
    title: 'Nefes Farkındalığı',
    description: '5 dakikalık nefes odaklı meditasyonla anlık istekleri ve kaygıyı yönetin.',
    content: { steps: [] },
    durationMinutes: 5,
    difficulty: 1,
    tags: ['farkındalık', 'nefes', 'meditasyon'],
    isEmergency: false,
    metadata: { evidenceBase: [], targetEmotions: [], contraindications: [], culturalAdaptations: {}, version: 1, lastReviewed: new Date(), reviewerId: '' },
  },
  {
    id: 'motivation-readiness',
    type: 'motivational' as const,
    addictionTypes: ['substance', 'alcohol', 'tobacco'] as const,
    title: 'Değişim Hazırlığı Ölçeği',
    description: 'Değişim için iç motivasyonunuzu ölçün ve ambivalansı keşfedin.',
    content: { steps: [] },
    durationMinutes: 10,
    difficulty: 2,
    tags: ['motivasyonel', 'değişim', 'hazırlık'],
    isEmergency: false,
    metadata: { evidenceBase: [], targetEmotions: [], contraindications: [], culturalAdaptations: {}, version: 1, lastReviewed: new Date(), reviewerId: '' },
  },
  {
    id: 'psychoeducation-addiction',
    type: 'psychoeducation' as const,
    addictionTypes: ['substance', 'digital_gaming', 'digital_social_media', 'gambling', 'alcohol', 'tobacco'] as const,
    title: 'Bağımlılık Bilimi: Neden Kurtulamak Zor?',
    description: 'Beyinin ödül sistemini, tolerans ve çekim sürecini anlayarak kendinizi affedin.',
    content: { steps: [] },
    durationMinutes: 10,
    difficulty: 1,
    tags: ['psikoeğitim', 'bilim', 'anlama'],
    isEmergency: false,
    metadata: { evidenceBase: [], targetEmotions: [], contraindications: [], culturalAdaptations: {}, version: 1, lastReviewed: new Date(), reviewerId: '' },
  },
  {
    id: 'behavioral-activation',
    type: 'behavioral' as const,
    addictionTypes: ['substance', 'digital_gaming', 'digital_social_media', 'gambling', 'alcohol', 'tobacco'] as const,
    title: 'Davranışsal Aktivasyon: Keyifli Aktiviteler Planlayın',
    description: 'Bağımlılık boşluğunu pozitif aktivitelerle doldurun, doğal ödül sisteminizi aktif edin.',
    content: { steps: [] },
    durationMinutes: 15,
    difficulty: 2,
    tags: ['davranışsal', 'aktivasyon', 'planlama'],
    isEmergency: false,
    metadata: { evidenceBase: [], targetEmotions: [], contraindications: [], culturalAdaptations: {}, version: 1, lastReviewed: new Date(), reviewerId: '' },
  },
  {
    id: 'crisis-urge-surfing',
    type: 'crisis' as const,
    addictionTypes: ['substance', 'digital_gaming', 'digital_social_media', 'gambling', 'alcohol', 'tobacco'] as const,
    title: 'İstek Dalgası Sörfing: Acil İstek Yönetimi',
    description: 'Şiddetli anlık isteği bir dalga gibi gözlemleyin, karşı koymadan geçmesini bekleyin.',
    content: { steps: [] },
    durationMinutes: 5,
    difficulty: 1,
    tags: ['acil', 'istkek', 'urfing'],
    isEmergency: true,
    metadata: { evidenceBase: [], targetEmotions: [], contraindications: [], culturalAdaptations: {}, version: 1, lastReviewed: new Date(), reviewerId: '' },
  },
];

export default function InterventionsScreen() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { todayInterventions, loadTodayInterventions } = useInterventionStore();
  const { theme } = useTheme();

  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadTodayInterventions();
  }, []);

  const filteredInterventions = MOCK_INTERVENTIONS.filter((intervention) => {
    const matchesCategory = activeCategory === 'all' || intervention.type === activeCategory;
    const matchesSearch = intervention.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      intervention.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesAddiction = (user?.primaryConcerns?.length ?? 0) === 0 ||
      intervention.addictionTypes.some(type => user?.primaryConcerns?.includes(type as any));
    return matchesCategory && matchesSearch && matchesAddiction;
  });

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={[typography.headlineMedium, { color: '#1A1A1A' }]}>
              Müdahale Programları
            </Text>
            <Text style={[typography.bodySmall, { color: '#757575' }]}>
              Size özel öneriler
            </Text>
          </View>
          <TouchableOpacity onPress={() => router.push('/interventions/search')} style={styles.searchButton}>
            <Ionicons name="search" size={24} color="#388E3C" />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Input
            placeholder="Müdahale ara..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            leftIcon={<Ionicons name="search" size={22} color="#757575" />}
            style={styles.searchInput}
          />
        </View>

        {/* Category Tabs */}
        <View style={styles.categoryTabs}>
          {INTERVENTION_CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              onPress={() => setActiveCategory(cat.id)}
              style={[
                styles.categoryTab,
                activeCategory === cat.id && styles.categoryTabActive,
              ]}
              activeOpacity={0.85}
            >
              <Ionicons name={cat.icon as any} size={20} color={activeCategory === cat.id ? '#388E3C' : '#757575'} />
              <Text style={[
                typography.labelSmall,
                { fontWeight: '600', color: activeCategory === cat.id ? '#388E3C' : '#757575' },
              ]}>
                {cat.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Today's Interventions */}
        {todayInterventions.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[typography.titleMedium, { color: '#1A1A1A' }]}>
                Bugünkü Müdahaleler
              </Text>
            </View>
            <View style={styles.interventionList}>
              {todayInterventions.slice(0, 3).map((progress) => {
                const intervention = MOCK_INTERVENTIONS.find(i => i.id === progress.interventionId);
                return intervention ? (
                  <InterventionCard
                    key={progress.interventionId}
                    intervention={intervention}
                    progress={progress}
                    onPress={() => router.push(`/interventions/${progress.interventionId}`)}
                  />
                ) : null;
              })}
            </View>
          </View>
        )}

        {/* All Interventions */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[typography.titleMedium, { color: '#1A1A1A' }]}>
              Tüm Programlar
            </Text>
          </View>

          {filteredInterventions.length === 0 ? (
            <Card style={styles.emptyCard}>
              <View style={styles.emptyState}>
                <MaterialCommunityIcons
                  name="magnify"
                  size={48}
                  color="#757575"
                />
                <Text style={[typography.bodyMedium, { color: '#757575', marginTop: 16, textAlign: 'center' }]}>
                  {searchQuery ? 'Aramanızla eşleşen program bulunamadı' : 'Bu kategoride program yok'}
                </Text>
              </View>
            </Card>
          ) : (
            <View style={styles.interventionList}>
              {filteredInterventions.map((intervention) => {
                const progress = todayInterventions.find(p => p.interventionId === intervention.id);
                return (
                  <InterventionCard
                    key={intervention.id}
                    intervention={intervention}
                    progress={progress}
                    onPress={() => router.push(`/interventions/${intervention.id}`)}
                  />
                );
              })}
            </View>
          )}
        </View>

        {/* Emergency Card */}
        <Card style={styles.crisisCard} variant="outlined">
          <View style={styles.crisisContent}>
            <View style={styles.crisisIcon}>
              <AntDesign name="Safety" size={28} color="#C62828" />
            </View>
            <View style={styles.crisisText}>
              <Text style={[typography.titleSmall, { color: '#C62828', fontWeight: 'bold' }]}>
                Acil Yardım Gerekli mi?
              </Text>
              <Text style={[typography.bodySmall, { color: '#757575' }]}>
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
    </SafeAreaView>
  );
}

// ============================================
// SUB COMPONENTS
// ============================================

interface InterventionCardProps {
  intervention: any;
  progress?: any;
  onPress: () => void;
}

function InterventionCard({ intervention, progress, onPress }: InterventionCardProps) {
  const { theme } = useTheme();
  const completedSteps = progress?.completedSteps || 0;
  const totalSteps = intervention.content?.steps?.length || 0;
  const status = progress?.status || 'not_started';

  return (
    <Card style={styles.interventionCard} onPress={onPress}>
      <View style={styles.interventionHeader}>
        <View style={[styles.interventionIcon, { backgroundColor: getTypeColor(intervention.type) }]}>
          <Ionicons name={getTypeIcon(intervention.type) as any} size={20} color={getTypeColor(intervention.type)} />
        </View>
        <View style={{ flex: 1 }}>
          <View style={styles.interventionTitleRow}>
            <Text style={[typography.bodyMedium, { color: '#1A1A1A', fontWeight: '600' }]}>
              {intervention.title}
            </Text>
            <Badge
              variant={intervention.isEmergency ? 'error' : 'default'}
              size="small"
            >
              {intervention.isEmergency ? 'Acil' : 'Başlanmadı'}
            </Badge>
          </View>
          <Text style={[typography.labelSmall, { color: '#757575' }]}>
            {intervention.durationMinutes} dk • Zorluk: {'★'.repeat(intervention.difficulty)}
          </Text>
        </View>
      </View>

      <Text style={[typography.bodySmall, { color: '#757575', marginTop: 8, marginBottom: 16 }]}>
        {intervention.description}
      </Text>

      <View style={styles.progressBar}>
        <View
          style={[
            styles.progressFill,
            { width: '0%', backgroundColor: '#388E3C' }
          ]}
        />
      </View>

      <View style={styles.interventionFooter}>
        <Text style={[typography.labelSmall, { color: '#757575' }]}>
          0 / {intervention.content?.steps?.length || 0} adım tamamlandı
        </Text>
        <Text style={[typography.labelSmall, { color: '#388E3C', fontWeight: '600' }]}>
          Başlat
        </Text>
      </View>
    </Card>
  );
}

function getTypeIcon(type: string): string {
  switch (type) {
    case 'cbt': return 'brain';
    case 'mindfulness': return 'leaf';
    case 'motivational': return 'flash';
    case 'psychoeducation': return 'book';
    case 'behavioral': return 'walk';
    case 'crisis': return 'alert-circle';
    default: return 'heart';
  }
}

function getTypeColor(type: string): string {
  switch (type) {
    case 'cbt': return '#388E3C';
    case 'mindfulness': return '#00695C';
    case 'motivational': return '#F57C00';
    case 'psychoeducation': return '#1565C0';
    case 'behavioral': return '#6A1B9A';
    case 'crisis': return '#C62828';
    default: return '#388E3C';
  }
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
      <Text style={{ ...typography.labelMedium, color: '#1A1A1A', fontWeight: '600', marginTop: 12 }}>
        {title}
      </Text>
      <Text style={{ ...typography.labelSmall, color: '#757575', marginTop: 4 }}>
        {subtitle}
      </Text>
    </TouchableOpacity>
  );
}

// ============================================
// STYLES
// ============================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    padding: 16,
    paddingBottom: 64,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  headerLeft: {
    flex: 1,
  },
  searchButton: {
    padding: 8,
  },
  searchContainer: {
    marginBottom: 16,
  },
  searchInput: {
    // Input styles handled by component
  },
  categoryTabs: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 24,
  },
  categoryTab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 9999,
    backgroundColor: '#FAFAFA',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  categoryTabActive: {
    backgroundColor: '#E8F5E9',
    borderColor: '#388E3C',
  },
  categoryTabText: {
    ...typography.labelSmall,
    fontWeight: '600',
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 24,
  },
  interventionList: {
    gap: 12,
  },
  interventionCard: {
    marginBottom: 12,
  },
  interventionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 12,
  },
  interventionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  interventionTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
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
  interventionFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#E0E0E0',
  },
  emptyCard: {
    marginBottom: 16,
  },
  emptyState: {
    alignItems: 'center',
    padding: 32,
  },
  crisisCard: {
    marginTop: 24,
  },
  crisisContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  crisisIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FDEDEC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  crisisText: { flex: 1 },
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
});