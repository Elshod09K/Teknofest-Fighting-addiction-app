# ZİHİN KORUYUCU

> **Bağımlılıkla Mücadelede Teknolojik Uygulamalar Yarışması (TEKNOFEST 2026)** için geliştirilen, yapay zeka destekli dijital dayanıklılık platformu.

[![Expo](https://img.shields.io/badge/Expo-51-000020?logo=expo&logoColor=white)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React%20Native-0.74-61DAFB?logo=react&logoColor=black)](https://reactnative.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?logo=typescript&logoColor=white)](https://typescriptlang.org)
[![Firebase](https://img.shields.io/badge/Firebase-10-FFCA28?logo=firebase&logoColor=black)](https://firebase.google.com)
[![TensorFlow Lite](https://img.shields.io/badge/TensorFlow%20Lite-ML-FF6F00?logo=tensorflow&logoColor=white)](https://tensorflow.org/lite)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

## 🎯 Proje Hakkında

**ZİHİN KORUYUCU**, gençlerin (14-24 yaş) bağımlılık risklerini erken tespit edip, bilişsel-davranışçı terapi (CBT) tabanlı mikro müdahalelerle psikolojik dayanıklılık geliştiren, akran desteği ve YEDAM entegrasyonu sağlayan **gizlilik-öncelikli, çevrimdışı-çalışan mobil platformdur**.

### 🏆 Yarışma Hedefleri
- **Birincilik Ödülü**: 100.000 ₺ + 15.000 ₺ mentorlük
- **Finalist olma**: TEKNOFEST 2026 Şanlıurfa (30 Eylül - 4 Ekim 2026)

## ✨ Temel Özellikler

| Modül | Açıklama | Teknoloji |
|-------|----------|-----------|
| **Risk Değerlendirmesi** | I-PACE modeline dayalı, anonim anket + pasif sensör verisi ile AI risk skoru | TensorFlow Lite (on-device) |
| **Mikro Müdahaleler** | CBT, Mindfulness, Motivational Interviewing tabanlı 5-15 dk'lık interaktif modüller | React Native + JSON tabanlı içerik motoru |
| **YEDAM Entegrasyonu** | Konum bazlı en yakın YEDAM merkezi bulma, otomatik sevk özeti PDF üretimi | Firebase + Harita API |
| **Destek Grupları** | Anonim, moderatörlü akran destek çevreleri (bağımlılık türüne göre) | Firestore Realtime |
| **Gamification** | Günlük seri, rozetler, ilerleme takibi, aile/dost davet sistemi | Zustand + Local-first |
| **Gizlilik & Etik** | KVKK uyumlu, açık rıza formu, veri anonimizasyonu, çevrimdışı çalışma | Expo SecureStore + AsyncStorage |

## 🛠 Teknoloji Yığını

```
Frontend:     Expo 51 + React Native 0.74 + TypeScript
Navigation:   Expo Router (file-based)
State:        Zustand (persist middleware)
UI:           Custom Design System (Yeşilay Green theme)
ML:           TensorFlow Lite (on-device inference)
Backend:      Firebase Auth (anon + email) + Firestore + Storage
Auth:         Anonymous-first, KVKK compliant
Testing:      Jest + React Native Testing Library
CI/CD:        GitHub Actions + EAS Build + Fastlane
```

## 📁 Proje Yapısı

```
zihin-koruyucu/
├── app/                    # Expo Router pages
│   ├── (auth)/            # Login, register, consent
│   ├── (onboarding)/      # Welcome, profile, concerns
│   ├── (tabs)/            # Main tabs: home, risk, interventions, circles, yedam, profile
│   └── crisis/            # Emergency resources
├── src/
│   ├── components/        # Reusable UI components
│   │   └── ui/           # Button, Card, Input, Badge, ProgressRing, Avatar
│   ├── config/           # Firebase, constants
│   ├── hooks/            # useTheme, useAuth, useLocalization
│   ├── navigation/       # Route definitions
│   ├── screens/          # Screen components
│   ├── services/         # API, ML, notifications
│   ├── store/            # Zustand stores (auth, risk, intervention, circle)
│   ├── theme/            # Design tokens (colors, spacing, typography)
│   ├── types/            # TypeScript interfaces
│   └── utils/            # Helpers, validators
├── assets/               # Images, fonts, animations
├── functions/            # Firebase Cloud Functions
├── android/              # Android native config
├── ios/                  # iOS native config
├── firestore.rules       # Security rules
├── storage.rules         # Storage rules
└── .github/workflows/    # CI/CD
```

## 🚀 Hızlı Başlangıç

### Ön Koşullar
- Node.js 18+
- npm/yarn/pnpm
- Expo CLI (`npm install -g @expo/cli`)
- EAS CLI (`npm install -g eas-cli`)
- Android Studio / Xcode (native build için)
- Firebase projesi

### Kurulum

```bash
# 1. Repoyu klonlayın
git clone https://github.com/your-org/zihin-koruyucu.git
cd zihin-koruyucu

# 2. Bağımlılıkları yükleyin
npm install

# 3. Environment değişkenlerini ayarlayın
cp .env.example .env
# .env dosyasını Firebase config'lerinizle doldurun

# 4. Firebase'i yapılandırın
# - google-services.json -> android/app/
# - GoogleService-Info.plist -> ios/

# 5. Geliştirme sunucusunu başlatın
npm start

# 6. Uygulamayı çalıştırın
# Android: npm run android
# iOS: npm run ios
# Web: npm run web
```

### Firebase Kurulumu

1. **Firebase Console**'de Firebase Console'da yeni proje oluşturun
2. **Authentication** > Sign-in method > Anonymous + Email/Password aktif edin
3. **Firestore Database** > Create database > Start in production mode
4. **Storage** > Get started
5. `firestore.rules` ve `storage.rules` deploy edin:
   ```bash
   npm install -g firebase-tools
   firebase login
   firebase deploy --only firestore:rules,storage
   ```
6. Proje ayarlarından config değerlerini `.env` dosyasına kopyalayın

## 📱 Uygulama Akışı

```
┌─────────────┐     ┌──────────────┐     ┌────────────────┐
│  Giriş/     │────▶│  Onboarding  │────▶│  Ana Uygulama  │
│  Kayıt      │     │  (5 adım)    │     │  (Tab Nav)     │
└─────────────┘     └──────────────┘     └───────┬────────┘
                                                 │
                    ┌────────────────┬───────────┼───────────┬────────────┐
                    ▼                ▼           ▼           ▼            ▼
               ┌──────────┐    ┌───────────┐ ┌────────┐ ┌────────┐ ┌──────────┐
               │ Risk     │    │ Müdahale  │ │YEDAM   │ │Gruplar │ │ Profil   │
               │ Değerlend│    │ Kütüphanesi│ │Bul     │ │        │ │          │
               └──────────┘    └───────────┘ └────────┘ └────────┘ └──────────┘
```

## 🧠 Bilimsel Temel

| Alan | Referans | Uygulama |
|------|----------|----------|
| **I-PACE Model** | Brand et al. (2016) | Risk faktörü kategorilendirme |
| **CBT** | Beck (2011) | Düşünce kayıtları, bilişsel yeniden yapılandırma |
| **Motivational Interviewing** | Miller & Rollnick (2013) | Değişim hazırlığı değerlendirme, ambivalans çözümü |
| **Self-Determination Theory** | Deci & Ryan (2000) | Otonomi, yetkinlik, bağlılık destekleme |
| **Digital Phenotyping** | Torous et al. (2019) | Yazma dinamikleri, uyku, kullanım pattern'leri |

### Türkçe Literatür Kaynakları
- Yeşilay Yıllık Raporları (2020-2024)
- TÜİK Sağlık Araştırması Bağımlılık Modülleri
- TPD (Türk Psikiyatri Derneği) Klinik Rehberleri
- YEDAM Standartları ve Protokolleri

## 🔒 Gizlilik ve Etik (KVKK Uyumluluğu)

- **Veri Minimizasyonu**: Sadece gerekli veriler toplanır
- **Anonimizasyon**: Kullanıcı ID'leri hash'lenir, PII toplanmaz
- **Çevrimdışı Öncelikli**: ML modeli cihazda çalışır, veri çıkmaz
- **Açık Rıza**: Onboarding'de KVKK metni + imza
- **Veri Hakkı**: Silme, taşıma, erişim talepleri için UI
- **Yaş Kontrolü**: 15 altı için veli izni akışı

## 🧪 Test

```bash
# Unit testler
npm test

# Coverage raporu
npm run test:coverage

# E2E testler (Detox)
npm run test:e2e
```

## 📦 Build & Deploy

### Development Build (EAS)
```bash
# Android
eas build --platform android --profile development

# iOS
eas build --platform ios --profile development
```

### Production Build
```bash
# Android AAB (Play Store)
eas build --platform android --profile production

# iOS IPA (App Store)
eas build --platform ios --profile production
```

### Store Submission
```bash
# Android
eas submit --platform android --profile production

# iOS
eas submit --platform ios --profile production
```

## 📊 Yarışma Değerlendirme Kriterlerine Uygunluk

| Kriter | Ağırlık | ZİHİN KORUYUCU Yaklaşımı |
|--------|---------|--------------------------|
| **Problem Tanımı & Bilimsel Dayanak** | %15 | I-PACE + CBT + Yeşilay verileri |
| **Çözüm Üretimi** | %20 | AI risk + mikro CBT + YEDAM sevki |
| **Özgünlük** | %12 | Pasif sensör + on-device ML + anonim akran çevreleri |
| **Teknik Yeterlilik** | %15 | Expo + TF Lite + Firebase offline-first |
| **Toplumsal Etki** | %12 | Ölçeklenebilir, okul/üniversite entegrasyonu |
| **Etik & Biçimsel** | %6 | KVKK, açık rıza, anonim, veli izni |
| **Prototip/Çalışabilirlik** | %25 | Tam fonksiyonel demo, cihazda çalışır |
| **Sunum/Anlatım** | %10 | 5 dk demo + 10 dk pitch hazır |

## 🤝 Katkıda Bulunma

1. Fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Değişikliklerinizi commit edin (`git commit -m 'Add amazing feature'`)
4. Branch'inizi push edin (`git push origin feature/amazing-feature`)
5. Pull Request açın

### Kod Standartları
- TypeScript strict mode
- ESLint + Prettier (airbnb config)
- Conventional Commits
- %80+ test coverage hedefi

## 📄 Lisans

MIT License - detaylar için `LICENSE` dosyasına bakın.

## 👥 Takım

| Rol | İsim |
|-----|------|
| **Proje Lideri / Full Stack** | Elshod |
| **Frontend Geliştirici** | Jasur |
| **AI/ML Mühendisi** | Shohjahon |
| **Danışman (CS/AI)** | Nurislom |

## 📞 İletişim

- **E-posta**: team@zihinkoruyucu.tech
- **Yarışma Grubu**: [TEKNOFEST 2026 Google Group](https://groups.google.com/u/1/a/teknofest.org/g/2026-bagimlilikla-teknolojik-uygulamalar-yarismasi)
- **Yeşilay**: www.yesilay.org.tr | 191 (Bağımlılık Danışma Hattı)

---

**Not**: Bu proje TEKNOFEST 2026 "Bağımlılıklarla Mücadelede Teknolojik Uygulamalar Yarışması" kapsamında geliştirilmiştir. Tüm hakları takıma aittir.