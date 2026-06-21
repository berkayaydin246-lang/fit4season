# Fit 4 Seasons — UI Demo (Expo / React Native)

Mevsime göre uyarlanan sağlık & fitness uygulamasının **çalışan UI prototipi**.
Tüm veriler şimdilik sahte (mock) — amaç tasarımı canlı görmek.

## Çalıştırma

```bash
npm start
```

Sonra:
- **Telefonda:** Expo Go uygulamasını indir (App Store / Google Play), terminaldeki **QR kodu** okut.
  - Telefon ve bilgisayar **aynı Wi-Fi ağında** olmalı.
  - Ağ sorunu olursa: `npx expo start --tunnel`
- **Android emülatör:** `npm run android`
- **iOS simülatör (Mac):** `npm run ios`

## Ekranlar (8)

| Sekme / Ekran | Dosya |
|---|---|
| Ana Ekran (Dashboard) | `src/screens/DashboardScreen.tsx` |
| Mevsimsel Planlayıcı | `src/screens/PlanScreen.tsx` |
| İlerleme & Analiz | `src/screens/ProgressScreen.tsx` |
| Profil & Sağlık Merkezi | `src/screens/ProfileScreen.tsx` |
| Beslenme | `src/screens/NutritionScreen.tsx` |
| Uyku & Toparlanma | `src/screens/SleepScreen.tsx` |
| Ağırlık Antrenmanı | `src/screens/StrengthScreen.tsx` |
| Kardiyo | `src/screens/CardioScreen.tsx` |
| Hızlı Ekle (+ modal) | `src/screens/QuickAddScreen.tsx` |

## Nasıl gezilir

- Alt menü: **Ana Sayfa · Plan · (+) · İlerleme · Profil**
- **Ana Ekran'daki kartlara** dokun → Beslenme / Uyku / Antrenman / Kardiyo açılır
- Ortadaki **+** → hızlı ekleme menüsü (tüm detay ekranlarına kısayol)
- **Plan**'da mevsim pill'lerine dokun → İlkbahar / Yaz / Sonbahar / Kış değişir
- **Antrenman**'da set kutucuklarını işaretle + "Dinlenme" → çalışan geri sayım
- **Beslenme**'de su damlası **+** → su ekle

## Mimari

- `src/theme.ts` — renk paleti, mevsim sistemi, spacing, tipografi (tasarım sistemi)
- `src/data.ts` — tüm mock veri
- `src/ui.tsx` — tekrar kullanılabilir bileşenler (Ring, Card, Sparkline, BarChart, butonlar, pill, header...)
- `App.tsx` — navigasyon (5 tab + yükseltilmiş + butonu + detay stack)

## Teknoloji

Expo SDK 54 · React Native 0.81 · TypeScript · React Navigation v7 · react-native-svg · expo-linear-gradient · @expo/vector-icons
