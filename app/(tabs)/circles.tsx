import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialCommunityIcons, AntDesign } from '@expo/vector-icons';
import { useAuthStore } from '@/store/authStore';
import { useCircleStore } from '@/store/circleStore';
import { useTheme } from '@/hooks/useTheme';
import { Button, Card, Badge, Input } from '@/components/ui';
import { PeerCircle, CircleType, AddictionType } from '@/types';
import { typography } from '@/theme';

const CIRCLE_TYPES = [
  { id: 'all', label: 'Tümü', icon: 'people' as const },
  { id: 'open', label: 'Açık', icon: 'people-outline' as const },
  { id: 'moderated', label: 'Modere', icon: 'shield-checkmark' as const },
  { id: 'closed', label: 'Kapalı', icon: 'lock-closed-outline' as const },
] as const;

const MOCK_CIRCLES: PeerCircle[] = [
  {
    id: 'circle-1',
    name: 'Yol Arkadaşları',
    description: 'Bağımlılıkla mücadele edenler için anonim destek grubu. Herkesin hikayesi önemlidir.',
    type: 'open',
    addictionFocus: ['substance', 'digital_gaming', 'alcohol'],
    maxMembers: 50,
    currentMembers: 23,
    moderatorIds: ['mod-1'],
    rules: [
      'Saygılı olun',
      'Kendinizi tanıtmayın, anonim kalın',
      'Tıbbi tavsiye vermeyin',
      'Spam yapmayın',
    ],
    isAnonymous: true,
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-20'),
    tags: ['genel', 'destek', 'anonim'],
  },
  {
    id: 'circle-2',
    name: 'Dijital Detoks Grubu',
    description: 'Sosyal medya ve oyun bağımlılığıyla mücadele edenler için. Haftalık hedefler koyuyoruz.',
    type: 'moderated',
    addictionFocus: ['digital_social_media', 'digital_gaming'],
    maxMembers: 30,
    currentMembers: 15,
    moderatorIds: ['mod-2', 'mod-3'],
    rules: [
      'Saygılı olun',
      'Haftalık hedef paylaşın',
      'İlerleme raporu yazın',
      'Tıbbi tavsiye vermeyin',
    ],
    isAnonymous: true,
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-25'),
    tags: ['dijital', 'detoks', 'haftalık'],
  },
  {
    id: 'circle-3',
    name: 'Aile Destek Çemberi',
    description: 'Bağımlı bireylerin aile üyeleri için destek ve rehberlik grubu.',
    type: 'closed',
    addictionFocus: ['substance', 'alcohol', 'gambling'],
    maxMembers: 20,
    currentMembers: 8,
    moderatorIds: ['mod-4'],
    rules: [
      'Kesinlikle gizlilik',
      'Hakimiyet sahibi olun',
      'Profesyonel yardım önerin',
      'Kendinizi suçlamayın',
    ],
    isAnonymous: false,
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-22'),
    tags: ['aile', 'destek', 'rehberlik'],
  },
  {
    id: 'circle-4',
    name: 'Yeni Başlayanlar',
    description: 'Yeni başladıysanız buraya hoş geldiniz. Sorularınızı sorun, deneyim paylaşın.',
    type: 'open',
    addictionFocus: ['substance', 'digital_gaming', 'digital_social_media', 'gambling', 'alcohol', 'tobacco'],
    maxMembers: 100,
    currentMembers: 45,
    moderatorIds: ['mod-5'],
    rules: [
      'Hoş geldiniz!',
      'Sorularınızı çekinmeyin',
      'Deneyim paylaşın',
      'Saygılı olun',
    ],
    isAnonymous: true,
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-25'),
    tags: ['yeni', 'başlangıç', 'destek'],
  },
] as const;

function CirclesScreen() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { allCircles, userCircles, loadAllCircles, loadUserCircles, joinCircle, leaveCircle, createCircle } = useCircleStore();
  const { theme } = useTheme();

  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadAllCircles();
    loadUserCircles();
  }, []);

  const filteredCircles = MOCK_CIRCLES.filter((circle) => {
    const matchesTab = activeTab === 'all' || circle.type === activeTab;
    const matchesSearch = circle.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      circle.description.toLowerCase().includes(searchQuery.toLowerCase());
    const userConcerns = user?.primaryConcerns ?? [];
    const matchesAddiction = userConcerns.length === 0 ||
      circle.addictionFocus.some(type => userConcerns.includes(type as AddictionType));
    return matchesTab && matchesSearch && matchesAddiction;
  });

  const userCirclesIds = userCircles.map(c => c.id);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={[typography.headlineMedium, { color: '#1A1A1A' }]}>
              Destek Grupları
            </Text>
            <Text style={[typography.bodySmall, { color: '#757575' }]}>
              Anonim destek toplulukları
            </Text>
          </View>
          <TouchableOpacity onPress={() => router.push('/circles/create')} style={styles.createButton}>
            <Ionicons name="add-circle" size={28} color="#388E3C" />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Input
            placeholder="Grup ara..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            leftIcon={<Ionicons name="search" size={22} color="#757575" />}
            style={styles.searchInput}
          />
        </View>

        {/* Tabs */}
        <View style={styles.categoryTabs}>
          {CIRCLE_TYPES.map((tab) => (
            <TouchableOpacity
              key={tab.id}
              onPress={() => setActiveTab(tab.id)}
              style={[
                styles.categoryTab,
                activeTab === tab.id && styles.categoryTabActive,
              ]}
              activeOpacity={0.85}
            >
              <Ionicons name={tab.icon} size={20} color={activeTab === tab.id ? '#388E3C' : '#757575'} />
              <Text style={[
                typography.labelSmall,
                { fontWeight: '600', color: activeTab === tab.id ? '#388E3C' : '#757575' },
              ]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* My Circles */}
        {userCircles.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[typography.titleMedium, { color: '#1A1A1A' }]}>
                Gruplarım
              </Text>
            </View>
            <View style={styles.circleList}>
              {userCircles.slice(0, 3).map((circle) => (
                <CircleCard
                  key={circle.id}
                  circle={circle}
                  isMember={true}
                  onPress={() => router.push(`/circles/${circle.id}`)}
                />
              ))}
            </View>
            <TouchableOpacity
              onPress={() => setActiveTab('all')}
              style={styles.seeAllButton}
            >
              <Text style={[typography.labelMedium, { color: '#388E3C' }]}>
                Tümünü Gör
              </Text>
              <Ionicons name="chevron-forward" size={20} color="#388E3C" />
            </TouchableOpacity>
          </View>
        )}

        {/* Discover Circles */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[typography.titleMedium, { color: '#1A1A1A' }]}>
              Grubu Keşfet
            </Text>
          </View>

          {filteredCircles.length === 0 ? (
            <Card style={styles.emptyCard}>
              <View style={styles.emptyState}>
                <MaterialCommunityIcons
                  name="magnify"
                  size={48}
                  color="#757575"
                />
                <Text style={[typography.bodyMedium, { color: '#757575', marginTop: 16, textAlign: 'center' }]}>
                  {searchQuery ? 'Aramanızla eşleşen grup bulunamadı' : 'Bu kategoride grup yok'}
                </Text>
              </View>
            </Card>
          ) : (
            <View style={styles.circleList}>
              {filteredCircles.map((circle) => (
                <CircleCard
                  key={circle.id}
                  circle={circle}
                  isMember={userCirclesIds.includes(circle.id)}
                  onPress={() => router.push(`/circles/${circle.id}`)}
                />
              ))}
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

interface CircleCardProps {
  circle: PeerCircle;
  isMember: boolean;
  onPress: () => void;
}

function CircleCard({ circle, isMember, onPress }: CircleCardProps) {
  const { theme } = useTheme();

  return (
    <Card style={styles.circleCard} onPress={onPress}>
      <View style={styles.circleCardContent}>
        <View style={styles.circleHeader}>
          <View style={[styles.circleAvatar, { backgroundColor: getTypeColor(circle.type) }]}>
            <Ionicons name={getTypeIcon(circle.type) as any} size={24} color="#FFFFFF" />
          </View>
          <View style={{ flex: 1 }}>
            <View style={styles.circleTitleRow}>
              <Text style={[typography.bodyMedium, { color: '#1A1A1A', fontWeight: '600' }]}>
                {circle.name}
              </Text>
              <Badge
                variant={circle.type === 'closed' ? 'warning' : circle.type === 'moderated' ? 'info' : 'default'}
                size="small"
              >
                {circle.type === 'closed' ? 'Kapalı' : circle.type === 'moderated' ? 'Modere' : 'Açık'}
              </Badge>
            </View>
            <Text style={[typography.labelSmall, { color: '#757575' }]}>
              {circle.currentMembers} / {circle.maxMembers} üye
            </Text>
          </View>
        </View>

        <Text style={[typography.bodySmall, { color: '#757575', marginTop: 8, marginBottom: 16 }]}>
          {circle.description}
        </Text>

        <View style={styles.tagsRow}>
          {circle.tags.slice(0, 3).map((tag, i) => (
            <Badge key={i} variant="default" size="small">
              #{tag}
            </Badge>
          ))}
        </View>

        <View style={styles.circleFooter}>
          <Text style={[typography.labelSmall, { color: '#757575' }]}>
            {circle.currentMembers} / {circle.maxMembers} üye
          </Text>
          <Text style={[typography.labelSmall, { color: '#388E3C', fontWeight: '600' }]}>
            {isMember ? 'Üyesiniz \u2713' : 'Katıl'}
          </Text>
        </View>
      </View>
    </Card>
  );
}

function getTypeIcon(type: CircleType): string {
  switch (type) {
    case 'open': return 'people-outline';
    case 'moderated': return 'shield-checkmark';
    case 'closed': return 'lock-closed-outline';
    case 'crisis': return 'alert-circle';
    default: return 'people';
  }
}

function getTypeColor(type: CircleType): string {
  switch (type) {
    case 'open': return '#388E3C';
    case 'moderated': return '#1565C0';
    case 'closed': return '#F57C00';
    case 'crisis': return '#C62828';
    default: return '#388E3C';
  }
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
  createButton: {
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
  circleList: {
    gap: 12,
  },
  circleCard: {
    marginBottom: 12,
  },
  circleCardContent: {
    padding: 0,
  },
  circleHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 12,
  },
  circleAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  circleTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  tagsRow: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
    marginBottom: 12,
  },
  circleFooter: {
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
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 8,
    paddingVertical: 4,
  },
});

export default CirclesScreen;