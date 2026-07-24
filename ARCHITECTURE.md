# ZİHİN KORUYUCU - Mimari Dokümantasyon

## Genel Bakış

Bu doküman, ZİHİN KORUYUCU uygulamasının yazılım mimarisini, tasarım kararlarını ve teknik uygulama detaylarını açıklar.

## Mimari Desen

**Clean Architecture + Feature-First + Offline-First** yaklaşımı benimsenmiştir.

```
┌─────────────────────────────────────────────────────────────┐
│                      Presentation Layer                      │
│  (Expo Router Screens → React Components → UI Kit)          │
├─────────────────────────────────────────────────────────────┤
│                      State Management                        │
│  (Zustand Stores: auth, risk, intervention, circle, ui)     │
├─────────────────────────────────────────────────────────────┤
│                      Domain Layer                            │
│  (Types, Interfaces, Business Logic, Validators)            │
├─────────────────────────────────────────────────────────────┤
│                      Data Layer                              │
│  (Firebase Services → Repository Pattern → Local Cache)     │
├─────────────────────────────────────────────────────────────┤
│                      Platform Layer                          │
│  (React Native, Expo Modules, Native Bridges)               │
└─────────────────────────────────────────────────────────────┘
```

## Katman Detayları

### 1. Presentation Layer (`app/`, `src/components/`, `src/screens/`)

- **Expo Router** ile file-based routing
- **React Server Components** kullanılmaz (React Native uyumsuzluğu)
- **UI Kit** (`src/components/ui/`) - tema uyumlu, erişilebilir bileşenler
- **Screen Components** - sayfa mantığı, navigation, form handling

### 2. State Management (`src/store/`)

**Zustand** seçilmiştir (Redux Toolkit'ten daha hafif, TypeScript dostu).

```typescript
// Store yapısı
interface StoreState {
  // State
  user: UserProfile | null;
  riskProfile: RiskProfile | null;
  // Actions
  setUser: (user) => void;
  // Async actions
  loadRiskProfile: () => Promise<void>;
}

// Persist middleware ile AsyncStorage'da saklanır
```

**Store'lar:**
- `authStore` - Kimlik doğrulama, kullanıcı profili, onboarding durumu
- `riskStore` - Risk profili, ML tahminleri, değerlendirme geçmişi
- `interventionStore` - Müdahale kütüphanesi, günlük atamalar, ilerleme
- `circleStore` - Destek grupları, üyelikler, gönderiler
- `uiStore` - Tema, dil, bildirim ayarları, global loading

### 3. Domain Layer (`src/types/`, `src/utils/validators.ts`)

**TypeScript interfaces** - `zod` ile runtime validation.

```typescript
// Örnek: Risk profili
interface RiskProfile {
  currentLevel: RiskLevel;        // 'low' | 'moderate' | 'high' | 'critical'
  score: number;                  // 0-100
  factors: RiskFactor[];          // Ağırlıklı risk faktörleri
  subtypeScores: Record<AddictionType, number>;
  assessmentHistory: RiskAssessmentSnapshot[];
}
```

### 4. Data Layer (`src/services/`, `src/config/firebase.ts`)

**Repository Pattern** - Firebase servisleri soyutlanır.

```typescript
// Firebase servis örneği
class RiskRepository {
  async getRiskProfile(userId: string): Promise<RiskProfile | null>
  async saveRiskProfile(profile: RiskProfile): Promise<void>
  async subscribeToRiskProfile(userId: string, callback: (profile) => void): () => void
}
```

**Offline-First Stratejisi:**
- Firestore `enableNetwork()` / `disableNetwork()` kontrolü
- `AsyncStorage` + `MMKV` ile local cache
- Conflict resolution: `last-write-wins` + server timestamp
- Background sync: `expo-task-manager` + `expo-background-fetch`

### 5. ML Pipeline (`src/services/ml/`)

**TensorFlow Lite** modeli cihazda çalışır.

```
┌────────────────────────────────────────────────────────────┐
│                    On-Device ML Pipeline                    │
├────────────────────────────────────────────────────────────┤
│  Feature Extraction    │  TF Lite Model    │  Inference    │
│  ──────────────────    │  ──────────────   │  ─────────    │
│  • Typing dynamics     │  • 50KB quantized │  • Risk score │
│  • Sleep patterns      │  • 4-layer MLP    │  • Subtype    │
│  • Usage stats         │  • Input: 32 feat │  • Confidence │
│  • Self-reports        │  • Output: 8 dim  │  • Top factors│
└────────────────────────────────────────────────────────────┘
```

**Model Eğitimi** (ayrı repo):
- Veri: Anonimleştirilmiş yarışma verisi + syntetik veri
- Özellikler: 32 boyutlu (davranışsal + psikolojik + çevresel)
- Model: Quantized INT8 TFLite (~50KB)
- Güncelleme: Firebase Remote Config ile OTA

### 6. Navigation (`src/navigation/`, `app/_layout.tsx`)

**Expo Router v3** ile type-safe routing.

```
Root Layout
├── (auth)           # Login, Register, Consent
├── (onboarding)     # 5-step flow
├── (tabs)           # Main app tabs
│   ├── home
│   ├── risk
│   ├── interventions
│   ├── circles
│   ├── yedam
│   └── profile
└── crisis           # Modal stack
```

**Deep Linking:** `zihinkoruyucu://interventions/cbt-thought-record`

## Veri Modelleri (Firestore)

### Collections

```
users/{uid}
  - profile: UserProfile
  - riskProfile: RiskProfile (subcollection: assessments/{date})
  - interventions: UserIntervention[]
  - dailyCheckIns: DailyCheckIn[] (subcollection)
  - circles: CircleMembership[] (subcollection)
  - badges: UserBadge[]
  - referrals: YEDAMReferral[]
  - settings: NotificationSettings
  - consents: KVKKConsent[]

circles/{circleId}
  - metadata: PeerCircle
  - posts/{postId}: CirclePost
  - members/{uid}: CircleMembership

yedamCenters/{centerId}: YEDAMCenter (read-only, admin yazabilir)

interventions/{interventionId}: Intervention (read-only, versioned)

mlModels/{modelId}: MLModelMetadata (version, checksum, download URL)
```

### Güvenlik Kuralları (Özet)

```javascript
// users/{uid} - sadece sahibi okuyup yazabilir
match /users/{uid} {
  allow read, write: if request.auth != null && request.auth.uid == uid;
  // Anonim kullanıcılar için: custom claim 'anonymous' kontrolü
}

// circles - üye olanlar okuyabilir, moderatör yazabilir
match /circles/{circleId} {
  allow read: if isMember(circleId);
  allow write: if isModerator(circleId);
}

// interventions - herkes okuyabilir (public content)
match /interventions/{interventionId} {
  allow read: if true;
}
```

## Tema Sistemi (`src/theme/`)

**Design Tokens** - Figma/Design System'den kod’a single source of truth.

```typescript
// tokens.ts - Raw tokens
export const colors = {
  primary: { 50: '#E8F5E9', ..., 700: '#388E3C', 900: '#1B5E20' }, // Yeşilay Green
  // ...
};

// theme.ts - Semantic aliases
export const lightTheme = {
  colors: {
    surface: { primary: '#FFFFFF', ... },
    text: { primary: '#1A1A1A', ... },
    risk: { low: '#388E3C', critical: '#C62828', ... },
  },
  // ...
};
```

**Hook:** `useTheme()` → `{ theme, colorScheme, toggleTheme }`

**Dark Mode:** `useColorScheme()` + manual override

## Uluslararasılaştırma (i18n)

**i18next + react-i18next** + `expo-localization`.

```
src/locales/
├── tr/
│   ├── common.json
│   ├── auth.json
│   ├── risk.json
│   └── crisis.json
└── en/
    └── ...
```

**Hook:** `useLocalization()` → `{ t, language, setLanguage }`

## Bildirimler

**expo-notifications** + Firebase Cloud Messaging.

| Tür | Tetikleyici | Kanal |
|-----|-------------|-------|
| Günlük kontrol | 09:00 lokal | `daily_checkin` |
| Müdahale hatırlatıcı | Kullanıcı ayarına göre | `intervention_reminder` |
| Risk uyarısı | ML risk ≥ high | `risk_alert` (high priority) |
| Grup aktivitesi | Yeni mesaj/tepkı | `circle_activity` |
| Rozet kazanıldı | Anında | `badge_earned` |
| Haftalık rapor | Pazar 10:00 | `weekly_report` |

**Sessiz Saatler:** Kullanıcı ayarlanabilir (varsayılan 22:00-08:00)

## Hata Yönetimi ve Loglama

**Sentry** (opsiyonel) + **Firebase Crashlytics**.

```typescript
// Error boundary pattern
class ErrorBoundary extends React.Component {
  componentDidCatch(error, info) {
    logger.error('React Error', { error, info, userId: auth.currentUser?.uid });
  }
}
```

**Log Seviyeleri:** `debug`, `info`, `warn`, `error`, `fatal`

## Performans Optimizasyonları

| Alan | Teknik |
|------|--------|
| **Bundle Size** | Expo Router lazy loading, `metro-config` tree shaking |
| **Startup** | `expo-splash-screen` + `useFonts` preload, Hermes |
| **List Rendering** | `FlashList` (Shopify) + `getItemLayout` |
| **Images** | `expo-image` (WebP, caching, blurhash placeholder) |
| **Re-renders** | `React.memo`, `useMemo`, `useCallback`, Zustand selectors |
| **ML Inference** | WebGL delegate (iOS) / NNAPI (Android) |

## Güvenlik Kontrol Listesi

- [ ] Firebase App Check etkin
- [ ] Firestore rules production modunda
- [ ] Storage rules production modunda
- [ ] API keys `.env` içinde, repo’da yok
- [ ] Keystore/Provisioning profiles CI secret’larda
- [ ] Sentry DSN production’da ayarlı
- [ ] KVKK metinleri güncel
- [ ] Penetrasyon testi (release öncesi)

## Ölçeklenebilirlik Planı

| Metrik | Hedef | Strateji |
|--------|-------|----------|
| **DAU** | 10K+ | Firestore auto-scaling, CDN for assets |
| **ML Inference** | <100ms p95 | On-device only, no cloud dependency |
| **Sync Latency** | <2s | Background fetch + exponential backoff |
| **Storage** | 100MB/user | Local-first, cloud backup optional |

## Teknik Borç ve Bilinen Sınırlamalar

1. **iOS Background Modes** - Sınırlı background execution (voip, fetch)
2. **Android Foreground Service** - Bildirim kanalı gerekli
3. **TF Lite Delegates** - Bazı cihazlarda NNAPI/WebGL desteklenmeyebilir
4. **Firestore Offline** - Büyük koleksiyonlarda cache boyutu sınırı
5. **Expo SDK** - Native modül için EAS Build / Prebuild gerekli

## Gelecek Çalışmalar

- [ ] Federated Learning (on-device model güncelleme)
- [ ] Wearable entegrasyonu (HealthKit / Health Connect)
- [ ] LLM tabanlı konversasyonel müdahale (on-device Gemma/Llama.cpp)
- [ ] Okul/Üniversite yönetici paneli (anonim aggragate analytics)
- [ ] Çok dilli sesli müdahale (TTS + STT offline)