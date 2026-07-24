import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, RefreshControl, Platform, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialCommunityIcons, FontAwesome5, AntDesign } from '@expo/vector-icons';
import { useAuthStore } from '@/store/authStore';
import { useRiskStore } from '@/store/riskStore';
import { useInterventionStore } from '@/store/interventionStore';
import { useCircleStore } from '@/store/circleStore';
import { useTheme } from '@/hooks/useTheme';
import { Button, Card, Badge, ProgressRing } from '@/components/ui';
import { RiskLevel, InterventionProgress } from '@/types';
import { space, typography, colors } from '@/theme';

const ASSESSMENT_QUESTIONS = [
  { id: 'q1', category: 'Kullanım Sıklığı', text: 'Son 2 haftada, endişe verdiğiniz davranışı ne sıklıkla yaptınız?', type: 'scale' as const, min: 0, max: 10, minLabel: 'Hiç', maxLabel: 'Sürekli' },
  { id: 'q2', category: 'Kontrol Kaybı', text: 'Bu davranışı başlatırken, istediğinizde durabiliyor musunuz?', type: 'scale' as const, min: 0, max: 10, minLabel: 'Kesinlikle Evet', maxLabel: 'Kesinlikle Hayır' },
  { id: 'q3', category: 'Yaşam Etkisi', text: 'Bu davranış, iş/okul, ilişki veya sağlığınızı ne derece olumsuz etkiliyor?', type: 'scale' as const, min: 0, max: 10, minLabel: 'Etki Yok', maxLabel: 'Ciddi Etki' },
  { id: 'q4', category: 'Tolerans', text: 'Aynı etkiyi almak için davranışınızı artırmanız gerekiyor mu?', type: 'scale' as const, min: 0, max: 10, minLabel: 'Hayır', maxLabel: 'Evet, Çok Artırdım' },
  { id: 'q5', category: 'Çekim Belirtileri', text: 'Davranışı yapamadığınızda huzursuzluk, öfke, kaygı ya da fiziksel rahatsızlık hissediyor musunuz?', type: 'scale' as const, min: 0, max: 10, minLabel: 'Hiç', maxLabel: 'Çok Şiddetli' },
  { id: 'q6', category: 'Kaçınma', text: 'Stres, üzüntü veya sıkıntı hissettiğinizde bu davranışı bir kaçış yolu olarak mı kullanıyorsunuz?', type: 'scale' as const, min: 0, max: 10, minLabel: 'Hiç', maxLabel: 'Her Zaman' },
  { id: 'q7', category: 'Sosyal İzolasyon', text: 'Bu davranış yüzünden arkadaşlarınız, aileniz veya sevdiklerinizle daha az zaman geçiriyor musunuz?', type: 'scale' as const, min: 0, max: 10, minLabel: 'Hayır', maxLabel: 'Evet, Çok Azaldı' },
  { id: 'q8', category: 'Değişim İstekliliği', text: 'Bu davranışı azaltmak veya bırakmak için ne kadar istekli ve kararlı hissediyorsunuz?', type: 'scale' as const, min: 0, max: 10, minLabel: 'Hiç İstekli Değilim', maxLabel: 'Çok İstekliyim' },
];

interface Question {
  id: string;
  category: string;
  text: string;
  type: 'scale';
  min: number;
  max: number;
  minLabel: string;
  maxLabel: string;
}

export default function RiskScreen() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { riskProfile, loadRiskProfile, updateRiskLevel } = useRiskStore();
  const { loadTodayInterventions } = useInterventionStore();
  const { loadUserCircles } = useCircleStore();
  const { theme } = useTheme();

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isAssessing, setIsAssessing] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [riskResult, setRiskResult] = useState<{ level: RiskLevel; score: number; factors: string[] } | null>(null);

  useEffect(() => {
    loadRiskProfile();
  }, []);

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

  const calculateRisk = () => {
    const values = Object.values(answers);
    if (values.length === 0) return { level: 'low' as RiskLevel, score: 0, factors: [] };

    const avgScore = values.reduce((sum, val) => sum + val, 0) / values.length;
    const normalizedScore = Math.round((avgScore / 10) * 100);

    let level: RiskLevel = 'low';
    if (normalizedScore >= 75) level = 'critical';
    else if (normalizedScore >= 50) level = 'high';
    else if (normalizedScore >= 25) level = 'moderate';

    const riskFactors = ASSESSMENT_QUESTIONS
      .filter((q, i) => answers[q.id] !== undefined && answers[q.id] >= 7)
      .map(q => q.category);

    updateRiskLevel(level, normalizedScore);
    return { level, score: normalizedScore, factors: riskFactors };
  };

  const handleSubmit = () => {
    const result = calculateRisk();
    setRiskResult({ ...result, factors: result.factors });
    setShowResult(true);
  };

  const handleRestart = () => {
    setAnswers({});
    setCurrentQuestion(0);
    setShowResult(false);
    setRiskResult(null);
  };

  if (showResult && riskResult) {
    const riskLevel = riskResult.level;
    const riskScore = riskResult.score;
    const riskColor = getRiskColor(riskLevel);
    const riskLabel = getRiskLabel(riskLevel);

    return (
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Card style={styles.resultCard}>
          <View style={styles.resultHeader}>
            <View>
              <Text style={[typography.labelMedium, { color: theme.colors.text.tertiary, textTransform: 'uppercase' }]}>
                Risk Değerlendirme Sonucu
              </Text>
              <Text style={[typography.headlineSmall, { color: riskColor, fontWeight: 'bold' }]}>
                {riskLabel}
              </Text>
            </View>
            <View style={styles.riskBadge}>
              <ProgressRing
                progress={riskResult.score / 100}
                size={70}
                strokeWidth={8}
                color={riskColor}
                backgroundColor={theme.colors.surface.tertiary}
              >
                <View style={styles.riskScoreCenter}>
                  <Text style={[typography.headlineMedium, { color: riskColor, fontWeight: 'bold' }]}>
                    {riskResult.score}
                  </Text>
                  <Text style={[typography.labelSmall, { color: theme.colors.text.tertiary }]}>
                    /100
                  </Text>
                </View>
              </ProgressRing>
            </View>
          </View>

          {riskResult.factors.length > 0 && (
            <View style={styles.riskFactors}>
              <Text style={[typography.titleSmall, { color: theme.colors.text.primary, marginBottom: theme.space.md }]}>
                Öne Çıkan Risk Alanları
              </Text>
              <View style={styles.factorsList}>
                {riskResult.factors.map((factor, i) => (
                  <View key={i} style={styles.factorItem}>
                    <View
                      style={[
                        styles.factorDot,
                        { backgroundColor: i === 0 ? theme.colors.error.main : i === 1 ? theme.colors.warning.main : theme.colors.success.main }
                      ]}
                    />
                    <View style={{ flex: 1 }}>
                      <Text style={[typography.bodySmall, { color: theme.colors.text.primary }]}>
                        {factor}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            </View>
          )}

          <View style={styles.resultActions}>
            <Button
              title="Detaylı Değerlendirme"
              variant="outline"
              onPress={() => router.push('/risk/detail')}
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

        <Card style={styles.recommendationCard}>
          <View style={styles.recommendationHeader}>
            <Ionicons name="bulb" size={28} color={theme.colors.accent[700]} />
            <Text style={[typography.titleMedium, { color: theme.colors.text.primary }]}>
              Kişiselleştirilmiş Öneriler
            </Text>
          </View>
          <Text style={[typography.bodyMedium, { color: theme.colors.text.secondary, marginTop: theme.space.sm, marginBottom: theme.space.lg }]}>
            Risk seviyenize göre hazırlanan bu öneriler, riskinizi azaltmanıza yardımcı olabilir.
          </Text>
          <View style={styles.recommendationList}>
            {riskResult.level === 'critical' && (
              <>
                <RecommendationItem
                  icon="medical"
                  title="Profesyonel Destek Alın"
                  desc="Kritik risk seviyesi için YEDAM veya bir uzmanla görüşmeniz şiddetle önerilir."
                  color={theme.colors.error.main}
                  onPress={() => router.push('/yedam')}
                />
                <RecommendationItem
                  icon="chatbubbles"
                  title="Acil Durum Hattı"
                  desc="191 Bağımlılık Danışma Hattı (7/24, ücretsiz, gizli)"
                  color={theme.colors.error.main}
                  onPress={() => router.push('/crisis')}
                />
              </>
            )}
            {(riskResult.level === 'critical' || riskResult.level === 'high') && (
              <>
                <RecommendationItem
                  icon="calendar"
                  title="Günlük Kontrol Yapın"
                  desc="Ruh halinizi ve isteklerinizi günlük takip ederek erken uyarı alın."
                  color={theme.colors.primary[700]}
                  onPress={() => router.push('/checkin')}
                />
                <RecommendationItem
                  icon="people"
                  title="Destek Grubuna Katılın"
                  desc="Benzer deneyimler yaşayanlarla anonim olarak bağ kurun, yalnız hissetmeyin."
                  color={theme.colors.secondary[500]}
                  onPress={() => router.push('/circles')}
                />
              </>
            )}
            {(riskResult.level === 'moderate' || riskResult.level === 'high') && (
              <>
                <RecommendationItem
                  icon="heart-outline"
                  title="Farkındalık Egzersizleri"
                  desc="5-10 dakikalık nefes ve farkındalık uygulamalarıyla stres yönetin."
                  color={theme.colors.accent[700]}
                  onPress={() => router.push('/interventions/mindfulness')}
                />
                <RecommendationItem
                  icon="document-text"
                  title="Düşünce Kayıtları Tutun"
                  desc="CBT tabanlı düşünce kayıtlarıyla otomatik olumsuz düşünceleri sorgulayın."
                  color={theme.colors.primary[700]}
                  onPress={() => router.push('/interventions/cbt-thought-record')}
                />
              </>
            )}
            {(riskResult.level === 'low' || riskResult.level === 'moderate') && (
              <>
                <RecommendationItem
                  icon="shield-check"
                  title="Dayanıklılığı Artırın"
                  desc="Düzenli egzersiz, uyku düzeni ve sosyal desteklerle psikolojik dayanıklılığınızı güçlendirin."
                  color={theme.colors.success.main}
                  onPress={() => router.push('/interventions/resilience')}
                />
                <RecommendationItem
                  icon="book"
                  title="Psikoeğitim İçerikleri"
                  desc="Bağımlılık mekanizmaları, başa çıkma stratejileri ve önleme yöntemleri hakkında bilgi edinin."
                  color={theme.colors.info.main}
                  onPress={() => router.push('/interventions/psychoeducation')}
                />
              </>
            )}
          </View>
        </Card>

        <View style={styles.sectionHeader}>
          <Text style={[typography.titleMedium, { color: theme.colors.text.primary }]}>
            Hızlı Erişim
          </Text>
        </View>

        <View style={styles.quickActionsGrid}>
          <QuickActionCard
            icon="calendar-check"
            iconFamily="Ionicons"
            title="Günlük Kontrol"
            subtitle="Ruh halinizi kaydedin"
            color={theme.colors.accent[700]}
            onPress={() => router.push('/checkin')}
          />
          <QuickActionCard
            icon="people"
            iconFamily="Ionicons"
            title="Destek Grupları"
            subtitle="Anonim akran desteği"
            color={theme.colors.primary[700]}
            onPress={() => router.push('/circles')}
          />
          <QuickActionCard
            icon="map-marker"
            iconFamily="MaterialCommunityIcons"
            title="Yakındaki YEDAM"
            subtitle="Profesyonel destek bulun"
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
        </View>

        <TouchableOpacity
          onPress={handleRestart}
          style={styles.restartButton}
        >
          <Text style={[typography.labelMedium, { color: theme.colors.text.tertiary }]}>
            Tekrar Değerlendirme Yap
          </Text>
        </TouchableOpacity>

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

  const question = ASSESSMENT_QUESTIONS[currentQuestion];
  const progress = (currentQuestion + 1) / ASSESSMENT_QUESTIONS.length;
  const answer = answers[question.id];

  return (
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.progressHeader}>
        <View style={styles.progressBarContainer}>
          <View style={styles.progressBarBackground}>
            <View
              style={[
                styles.progressBarFill,
                { width: `${progress * 100}%`, backgroundColor: theme.colors.primary[700] },
              ]}
            />
          </View>
        </View>
        <Text style={[typography.labelMedium, { color: theme.colors.text.tertiary, marginTop: theme.space.xs, textAlign: 'center' }]}>
          Soru {currentQuestion + 1} / {ASSESSMENT_QUESTIONS.length}
        </Text>
      </View>

      <Card style={styles.questionCard}>
        <View style={styles.questionHeader}>
          <Text style={[typography.labelSmall, { color: theme.colors.primary[700], textTransform: 'uppercase', fontWeight: '600' }]}>
            {question.category}
          </Text>
          <Text style={[typography.labelMedium, { color: theme.colors.text.tertiary }]}>
            Soru {currentQuestion + 1} / {ASSESSMENT_QUESTIONS.length}
          </Text>
        </View>

        <Text style={[typography.headlineSmall, { color: theme.colors.text.primary, marginBottom: theme.space.xl, lineHeight: 28 }]}>
          {question.text}
        </Text>

        <View style={styles.scaleContainer}>
          <View style={styles.scaleLabels}>
            <Text style={[typography.labelSmall, { color: theme.colors.text.secondary }]}>
              {question.minLabel}
            </Text>
            <Text style={[typography.labelSmall, { color: theme.colors.text.secondary }]}>
              {question.maxLabel}
            </Text>
          </View>

          <View style={styles.scaleTrack}>
            {[...Array(11)].map((_, i) => (
              <TouchableOpacity
                key={i}
                onPress={() => setAnswers(prev => ({ ...prev, [question.id]: i }))}
                style={[
                  styles.scaleButton,
                  answer === i && styles.scaleButtonActive,
                ]}
                activeOpacity={0.9}
              >
                <Text style={[
                  typography.labelMedium,
                  { color: answer === i ? theme.colors.text.inverse : theme.colors.text.secondary, fontWeight: '600' },
                ]}>
                  {i}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {answer !== undefined && (
            <View style={styles.selectedValue}>
              <Text style={[typography.bodyMedium, { color: theme.colors.primary[700], fontWeight: '600' }]}>
                Seçilen: {answer} / 10
              </Text>
            </View>
          )}
        </View>
      </Card>

      <View style={styles.navigation}>
        <TouchableOpacity
          onPress={() => currentQuestion > 0 && setCurrentQuestion(currentQuestion - 1)}
          disabled={currentQuestion === 0}
          style={[
            styles.navButton,
            currentQuestion === 0 && styles.navButtonDisabled,
          ]}
        >
          <Ionicons name="chevron-back" size={24} color={currentQuestion === 0 ? theme.colors.text.tertiary : theme.colors.primary[700]} />
        </TouchableOpacity>

        <View style={styles.navCenter}>
          <Text style={[typography.labelMedium, { color: theme.colors.text.secondary }]}>
            {currentQuestion + 1} / {ASSESSMENT_QUESTIONS.length}
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => currentQuestion < ASSESSMENT_QUESTIONS.length - 1 ? setCurrentQuestion(currentQuestion + 1) : handleSubmit()}
          disabled={answer === undefined}
          style={[
            styles.navButton,
            answer === undefined && styles.navButtonDisabled,
          ]}
        >
          <Ionicons
            name={currentQuestion === ASSESSMENT_QUESTIONS.length - 1 ? 'checkmark-circle' : 'chevron-forward'}
            size={24}
            color={answer === undefined ? theme.colors.text.tertiary : theme.colors.primary[700]}
          />
        </TouchableOpacity>
      </View>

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

interface RecommendationItemProps {
  icon: string;
  title: string;
  desc: string;
  color: string;
  onPress: () => void;
}

function RecommendationItem({ icon, title, desc, color, onPress }: RecommendationItemProps) {
  const { theme } = useTheme();
  return (
    <TouchableOpacity onPress={onPress} style={styles.recommendationItem} activeOpacity={0.85}>
      <View style={[styles.recommendationIcon, { backgroundColor: `${color}20` }]}>
        <Ionicons name={icon as any} size={24} color={color} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[typography.labelLarge, { color: theme.colors.text.primary, fontWeight: '600' }]}>
          {title}
        </Text>
        <Text style={[typography.bodySmall, { color: theme.colors.text.secondary, marginTop: theme.space.xs }]}>
          {desc}
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={theme.colors.text.tertiary} />
    </TouchableOpacity>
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

const styles = StyleSheet.create({
  content: {
    padding: 16,
    paddingBottom: 64,
  },
  progressHeader: {
    marginBottom: 24,
    alignItems: 'center',
  },
  progressBarContainer: {
    width: '100%',
    maxWidth: 300,
  },
  progressBarBackground: {
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  questionCard: {
    marginBottom: 24,
  },
  questionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  scaleContainer: {
    gap: 16,
  },
  scaleLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  scaleTrack: {
    flexDirection: 'row',
    gap: 4,
  },
  scaleButton: {
    width: '9%',
    aspectRatio: 1,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    backgroundColor: '#FAFAFA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scaleButtonActive: {
    borderColor: '#388E3C',
    backgroundColor: '#388E3C',
  },
  selectedValue: {
    marginTop: 8,
    alignItems: 'center',
  },
  navigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 24,
    paddingHorizontal: 24,
  },
  navButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FAFAFA',
    borderWidth: 1,
    borderColor: '#E0E0E0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  navButtonDisabled: {
    opacity: 0.4,
  },
  navCenter: {
    alignItems: 'center',
  },
  resultCard: {
    marginBottom: 24,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  riskBadge: {
    width: 70,
    height: 70,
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
    marginBottom: 24,
  },
  factorsList: {
    gap: 8,
  },
  factorItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 8,
    backgroundColor: '#FAFAFA',
    borderRadius: 12,
  },
  factorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  resultActions: {
    flexDirection: 'row',
    gap: 8,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#E0E0E0',
  },
  recommendationCard: {
    marginBottom: 24,
  },
  recommendationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  recommendationList: {
    gap: 12,
  },
  recommendationItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    padding: 12,
    backgroundColor: '#FAFAFA',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  recommendationIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 32,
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
  restartButton: {
    alignItems: 'center',
    paddingVertical: 24,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#E0E0E0',
    marginTop: 24,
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
});