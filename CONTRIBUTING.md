# Katkıda Bulunma Rehberi

ZİHİN KORUYUCU projesine katkıda bulunmak için teşekkürler! Bu rehber, proje standartlarını, geliştirme sürecini ve katkı süreçlerini açıklar.

## 📋 İçindekiler

- [Davranış Kuralları](#davranış-kuralları)
- [Geliştirme Ortamı Kurulumu](#geliştirme-ortamı-kurulumu)
- [Kod Standartları](#kod-standartları)
- [Git Workflow](#git-workflow)
- [Pull Request Süreci](#pull-request-süreci)
- [Test Yazma](#test-yazma)
- [Dokümantasyon](#dokümantasyon)
- [Sürümleme](#sürümleme)

## Davranış Kuralları

Bu proje [Contributor Covenant](https://www.contributor-covenant.org/) davranış kurallarını benimser. Herkesin güvenli, kapsayıcı ve saygılı bir ortamda çalışmasını hedefleriz.

### Beklentilerimiz

- Saygılı ve yapıcı iletişim
- Farklı bakış açılarına açıklık
- Yapıcı eleştiriyi kabullenme
- Topluluk odaklı kararlar
- Empati gösterme

### Kabul Edilemez Davranışlar

- Taciz, ayrımcılık, nefret söylemi
- Kişisel saldırılar, trollük
- İzinsiz özel bilgi paylaşımı
- Spam, reklam, off-topic içerik

İhlal bildirimi: `conduct@zihinkoruyucu.tech`

## Geliştirme Ortamı Kurulumu

### Ön Gereksinimler

| Araç | Sürüm | Kurulum |
|------|-------|---------|
| Node.js | 18.18+ (LTS) | `fnm install 18` veya `nvm install 18` |
| pnpm | 9+ | `corepack enable && corepack prepare pnpm@latest --activate` |
| Expo CLI | 7+ | `pnpm add -g expo-cli` |
| EAS CLI | 5+ | `pnpm add -g eas-cli` |
| Git | 2.40+ | Sistem paket yöneticisi |
| JDK | 17 (Android) | `sdkman install java 17.0.10-tem` |
| Xcode | 15+ (iOS) | Mac App Store |
| Android Studio | Koala+ | JetBrains Toolbox |

### Kurulum Adımları

```bash
# 1. Repository'yi klonlayın
git clone https://github.com/your-org/zihin-koruyucu.git
cd zihin-koruyucu

# 2. Bağımlılıkları yükleyin
pnpm install

# 3. Environment dosyasını oluşturun
cp .env.example .env
# .env dosyasını Firebase config değerlerinizle doldurun

# 4. Firebase'i başlatın (ilk kez)
firebase login
firebase use --add  # Proje seçin

# 5. Geliştirme sunucusunu başlatın
pnpm start

# 6. Yeni terminalde platform çalıştırın
# Android
pnpm android

# iOS (macOS gerekli)
pnpm ios

# Web
pnpm web
```

### IDE Önerileri

**VS Code** (önerilen) + Eklentiler:
- `esbenp.prettier-vscode`
- `dbaeumer.vscode-eslint`
- `bradlc.vscode-tailwindcss` (theme tokens için)
- `ms-azuretools.vscode-docker`
- `expo.vscode-expo-tools`
- `usernamehw.errorlens`

**Settings.json** (`.vscode/settings.json`):
```json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit",
    "source.organizeImports": "explicit"
  },
  "typescript.preferences.importModuleSpecifier": "non-relative",
  "editor.defaultFormatter": "esbenp.prettier-vscode"
}
```

## Kod Standartları

### TypeScript

- **Strict mode** zorunlu (`tsconfig.json` → `"strict": true`)
- **Explicit types** için `any` kullanmayın; `unknown` veya generics tercih edin
- **Interface vs Type**: Public API'lar için `interface`, internal için `type`
- **Zod** ile runtime validation (formlar, API response'ları)

```typescript
// ✅ İyi
interface UserProfile {
  uid: string;
  anonymousId: string;
  primaryConcerns: AddictionType[];
}

// ❌ Kötü
type UserProfile = {
  uid: any;
  concerns: string[];
}
```

### React / React Native

- **Function Components** + **Hooks** (Class components yok)
- **Custom Hooks** mantığı soyutlamak için (`useAuth`, `useRiskAssessment`)
- **React.memo**, `useMemo`, `useCallback` performans için (profiling sonrası)
- **Expo Router** navigation (string route'lar değil, `href` prop'ları)

```typescript
// ✅ İyi - Custom hook
function useRiskAssessment() {
  const { riskProfile, loadRiskProfile } = useRiskStore();
  const [isLoading, setIsLoading] = useState(false);

  const assess = useCallback(async () => {
    setIsLoading(true);
    try {
      await loadRiskProfile();
    } finally {
      setIsLoading(false);
    }
  }, [loadRiskProfile]);

  return { riskProfile, assess, isLoading };
}

// ❌ Kötü - Logic component içinde
function RiskScreen() {
  const [risk, setRisk] = useState(null);
  const assess = async () => { /* ... 50 satır logic */ };
}
```

### Styling / Theme

- **Design Tokens** (`src/theme/tokens.ts`) - Single source of truth
- **Theme Hook** (`useTheme()`) - Semantic color'lar için
- **Hardcoded renk/spacing YOK** - Token'ları kullanın
- **Responsive** - `useWindowDimensions()` + breakpoints

```typescript
// ✅ İyi
const { theme } = useTheme();
<View style={{ backgroundColor: theme.colors.surface.primary, padding: theme.space.md }}>

// ❌ Kötü
<View style={{ backgroundColor: '#FFFFFF', padding: 16 }}>
```

### Dosya Yapısı

```
src/
├── app/                    # Expo Router screens (route segments)
│   ├── (auth)/            # Route groups
│   ├── (tabs)/
│   └── _layout.tsx
├── components/
│   ├── ui/                # Primitive components (Button, Input, Card)
│   ├── forms/             # Form-specific components
│   ├── risk/              # Risk domain components
│   └── index.ts           # Barrel exports
├── hooks/                 # Custom hooks (useAuth, useTheme, etc.)
├── store/                 # Zustand stores
├── services/              # Firebase, ML, API services
├── types/                 # TypeScript interfaces, Zod schemas
├── utils/                 # Pure utility functions
├── constants/             # App-wide constants
├── theme/                 # Design tokens, theme factory
├── navigation/            # Navigation helpers
├── locales/               # i18n translations
└── config/                # Firebase, env config
```

### Naming Conventions

| Tür | Convention | Örnek |
|-----|------------|-------|
| Files/Components | PascalCase | `RiskAssessmentCard.tsx` |
| Hooks | camelCase + `use` prefix | `useRiskAssessment.ts` |
| Stores | camelCase + `Store` suffix | `riskStore.ts` |
| Types/Interfaces | PascalCase | `RiskProfile`, `AddictionType` |
| Constants | UPPER_SNAKE_CASE | `DEFAULT_APP_CONFIG` |
| Functions | camelCase | `calculateRiskScore()` |
| Zod Schemas | camelCase + `Schema` suffix | `loginSchema` |

## Git Workflow

### Branch Stratejisi

```
main                    # Production-ready, protected
├── develop             # Integration branch (optional)
├── feature/xyz         # Feature branches
├── fix/xyz             # Bug fixes
├── chore/xyz           # Maintenance
├── docs/xyz            # Documentation
└── release/v1.0.0      # Release preparation
```

### Branch Naming

```
<type>/<ticket-id>-<short-description>
feature/TK-123-add-cbt-thought-record
fix/TK-456-resolve-offline-sync-crash
chore/TK-789-update-dependencies
```

### Commit Mesajları (Conventional Commits)

```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

**Types:**
- `feat`: Yeni özellik
- `fix`: Hata düzeltme
- `docs`: Dokümantasyon
- `style`: Biçimlendirme (noktalama, boşluk)
- `refactor`: Kod yeniden yapılandırma
- `perf`: Performans iyileştirmesi
- `test`: Test ekleme/düzeltme
- `chore`: Bakım, bağımlılıklar
- `ci`: CI/CD değişiklikleri

**Örnekler:**
```
feat(risk): add passive typing dynamics to ML features

fix(auth): resolve anonymous login token refresh race condition

docs(readme): update firebase setup instructions

refactor(store): migrate intervention store to Immer middleware

perf(ml): quantize TF Lite model to INT8 (50KB -> 12KB)
```

## Pull Request Süreci

### PR Template

```markdown
## 📝 Değişiklik Özeti
Kısa ve net açıklama: Bu PR ne yapıyor?

## 🎯 İlgili Issue
Closes #123

## 🧪 Test Edildi mi?
- [ ] Unit testler eklendi/güncellendi
- [ ] E2E testler geçiyor
- [ ] Manuel test yapıldı (device/simulator)
- [ ] TypeScript `typecheck` geçiyor
- [ ] `lint` geçiyor

## 📱 Ekran Görüntüleri / Video
| Before | After |
|--------|-------|
| ![before](url) | ![after](url) |

## 🔍 Değişiklik Türü
- [ ] Feature
- [ ] Bug Fix
- [ ] Refactor
- [ ] Docs
- [ ] Chore

## ⚠️ Breaking Changes
Yok / Açıklama

## ✅ Checklist
- [ ] Kod standartlarına uygun
- [ ] Self-review yaptım
- [ ] Gerekli yerlerde yorum ekledim (complex logic)
- [ ] Dokümantasyon güncellendi (README, ARCHITECTURE, CHANGELOG)
- [ ] Migration gerekli mi? (Firestore rules, schema changes)
```

### Review Süreci

1. **Otomatik Kontroller** (CI):
   - `pnpm typecheck`
   - `pnpm lint`
   - `pnpm test`
   - `pnpm build:android` (preview)

2. **Code Review** (En az 1 approve):
   - Mantık doğruluğu
   - Performans etkisi
   - Güvenlik (PII, injection, auth bypass)
   - Erişilebilirlik (a11y)
   - Test coverage

3. **Merge**:
   - Squash and merge (varsayılan)
   - Linear history korunur
   - Branch silinir

## Test Yazma

### Test Piramidi

```
       ┌─────────────┐
       │   E2E (5%)  │  Detox - Critical paths only
       ├─────────────┤
       │Integration(15%)│  React Native Testing Library - Store + Service integration
       ├─────────────┤
       │   Unit (80%) │  Vitest - Pure functions, hooks, utils, store actions
       └─────────────┘
```

### Unit Test Örneği

```typescript
// src/utils/__tests__/riskCalculator.test.ts
import { describe, it, expect } from 'vitest';
import { calculateRiskScore, getRiskLevel } from '../riskCalculator';
import { RiskFactor } from '@/types';

describe('riskCalculator', () => {
  const mockFactors: RiskFactor[] = [
    { id: 'f1', type: 'behavioral', name: 'Late night usage', weight: 0.3, value: 0.8, evidence: [], source: 'passive_sensing' },
    { id: 'f2', type: 'psychological', name: 'High stress', weight: 0.5, value: 0.6, evidence: [], source: 'self_report' },
    { id: 'f3', type: 'social', name: 'Low support', weight: 0.2, value: 0.9, evidence: [], source: 'self_report' },
  ];

  it('calculates weighted risk score correctly', () => {
    // (0.3*0.8 + 0.5*0.6 + 0.2*0.9) / (0.3+0.5+0.2) = 0.72
    expect(calculateRiskScore(mockFactors)).toBe(72);
  });

  it('maps score to risk levels correctly', () => {
    expect(getRiskLevel(10)).toBe('low');
    expect(getRiskLevel(30)).toBe('moderate');
    expect(getRiskLevel(60)).toBe('high');
    expect(getRiskLevel(85)).toBe('critical');
  });

  it('returns 0 for empty factors', () => {
    expect(calculateRiskScore([])).toBe(0);
  });
});
```

### Hook Test Örneği

```typescript
// src/hooks/__tests__/useRiskAssessment.test.ts
import { renderHook, act } from '@testing-library/react';
import { useRiskAssessment } from '../useRiskAssessment';
import { useRiskStore } from '@/store/riskStore';

// Mock store
vi.mock('@/store/riskStore', () => ({
  useRiskStore: () => ({
    riskProfile: null,
    loadRiskProfile: vi.fn().mockResolvedValue(undefined),
  }),
}));

describe('useRiskAssessment', () => {
  it('returns loading state during assessment', async () => {
    const { result } = renderHook(() => useRiskAssessment());

    expect(result.current.isLoading).toBe(false);

    await act(async () => {
      await result.current.assess();
    });

    expect(result.current.isLoading).toBe(false);
  });
});
```

### E2E Test (Detox)

```typescript
// e2e/riskAssessment.e2e.ts
describe('Risk Assessment Flow', () => {
  beforeAll(async () => {
    await device.launchApp({ newInstance: true, delete: true });
  });

  it('should complete risk assessment and show result', async () => {
    await element(by.id('start-assessment')).tap();
    await element(by.id('question-1-option-2')).tap();
    await element(by.id('question-2-option-3')).tap();
    await element(by.id('submit-assessment')).tap();

    await waitFor(element(by.id('risk-result')))
      .toBeVisible()
      .withTimeout(5000);

    expect(await element(by.id('risk-level')).getText()).toMatch(/Düşük|Orta|Yüksek|Kritik/);
  });
});
```

### Test Komutları

```bash
# Unit testler
pnpm test

# Coverage raporu
pnpm test:coverage

# Watch mode
pnpm test:watch

# E2E (device/simulator bağlıyken)
pnpm test:e2e

# Type check
pnpm typecheck
```

## Dokümantasyon

### Güncellenmesi Gereken Dosyalar

| Değişiklik Türü | Güncellenecek Dosyalar |
|-----------------|------------------------|
| Yeni özellik | `README.md`, `ARCHITECTURE.md`, `CHANGELOG.md` |
| API değişikliği | `ARCHITECTURE.md`, relevant `*.md` in `docs/` |
| Config değişikliği | `README.md` (Environment variables), `.env.example` |
| Yeni dependency | `CHANGELOG.md`, `ARCHITECTURE.md` (External dependencies) |
| Breaking change | `CHANGELOG.md` (Prominent), Migration guide in `docs/` |

### CHANGELOG Formatı

```markdown
## [1.2.0] - 2026-07-15

### Added
- **Risk Assessment**: Passive typing dynamics feature extraction for ML model
- **Interventions**: New CBT thought record module with 12 guided steps
- **Accessibility**: Screen reader support for risk gauge component

### Changed
- **ML Model**: Upgraded to v2.1 (quantized INT8, 12KB, 40% faster inference)
- **Theme**: Updated primary green to match Yeşilay brand guidelines (#388E3C)

### Fixed
- **Auth**: Fixed anonymous login token refresh race condition
- **Sync**: Resolved offline-first conflict resolution for daily check-ins

### Security
- **Firebase**: Updated App Check configuration for production
- **Storage**: Enforced signed URLs for all media downloads

### Deprecated
- `useLegacyRiskCalculator` hook (use `useRiskAssessment` instead)
```

## Sürümleme

**Semantic Versioning (SemVer)** kullanılır: `MAJOR.MINOR.PATCH`

| Sürüm Bileşeni | Ne Zaman Artırılır |
|----------------|-------------------|
| **MAJOR** | Breaking changes, API removals, schema migrations |
| **MINOR** | Yeni özellikler, backward-compatible improvements |
| **PATCH** | Bug fixes, security patches, docs, chore |

### Release Süreci

```bash
# 1. Release branch oluştur
git checkout -b release/v1.2.0 develop

# 2. Version bump (package.json, app.json, CHANGELOG.md)
pnpm version minor  # veya major/patch

# 3. CHANGELOG.md'yi güncelle

# 4. PR aç → review → merge to main

# 5. Tag oluştur
git tag -a v1.2.0 -m "Release v1.2.0"
git push origin v1.2.0

# 6. EAS Build & Submit
eas build --platform all --profile production
eas submit --platform all --profile production
```

## SSS

### Soru: Yeni bir müdahale türü eklemek istiyorum, nereye başlarım?

1. `src/types/intervention.ts` → `InterventionType` enum'una ekle
2. `src/constants/interventions.ts` → Yeni intervention content'i ekle
3. `src/store/interventionStore.ts` → `getRecommendedInterventions` filtresini güncelle
4. `src/components/interventions/` → UI bileşeni oluştur
5. Test yaz → PR aç

### Soru: Firestore schema değiştirmem gerekiyor?

1. Migration script yaz (`scripts/migrate-*.ts`)
2. `firestore.rules` güncelle
3. `ARCHITECTURE.md` → Data Models bölümünü güncelle
4. PR'da "Migration Required" label'ı ekle

### Soru: Native modül eklemem gerekiyor (Swift/Kotlin)?

1. `expo-prebuild` çalıştır → native projects açılır
2. Native kodu `ios/` / `android/` altına ekle
3. `expo-modules-core` ile bridge yaz
4. `app.json` → `plugins` array'e config ekle
5. EAS Build ile test et

---

**Sorunuz mu var?** `docs@zihinkoruyucu.tech` veya GitHub Discussions'a yazın.