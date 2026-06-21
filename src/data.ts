// Fit 4 Seasons — Mock veri katmanı (statik / demo amaçlı)
import { SeasonKey } from './theme';

export const user = {
  name: 'Selin',
  fullName: 'Selin Yılmaz',
  membership: 'Fit 4 Seasons Üyesi',
  motto: 'Hedef: Daha Sağlıklı Bir Yaşam',
  age: 28,
  height: 168,
  weight: 61,
  bmi: 21.6,
  goal: 'Yağ yak & forma gir',
  level: 'Orta Seviye',
};

// Aktif mevsim — tarihten otomatik (Türkiye takvimi)
export function currentSeason(date = new Date()): SeasonKey {
  const m = date.getMonth(); // 0=Ocak
  if (m >= 2 && m <= 4) return 'spring';
  if (m >= 5 && m <= 7) return 'summer';
  if (m >= 8 && m <= 10) return 'autumn';
  return 'winter';
}

export const today = {
  dateLabel: '17 Mayıs 2025, Cuma',
  wellnessScore: 87,
  cards: [
    { key: 'water', label: 'Su', value: '2.1 / 2.5 L', pct: 0.84, icon: 'droplet', color: '#42A5F5', target: 'nutrition' },
    { key: 'sleep', label: 'Uyku', value: '7s 32dk', pct: 0.78, icon: 'moon', color: '#9575CD', target: 'sleep' },
    { key: 'nutrition', label: 'Beslenme', value: '1.680 / 2.200', pct: 0.76, icon: 'apple', color: '#7CB342', target: 'nutrition' },
    { key: 'strength', label: 'Ağırlık Ant.', value: 'Göğüs + Triceps', pct: 0.90, icon: 'dumbbell', color: '#FF7043', target: 'strength' },
    { key: 'cardio', label: 'Kardiyo', value: '320 kcal', pct: 0.72, icon: 'activity', color: '#F4A24C', target: 'cardio' },
    { key: 'steps', label: 'Adım', value: '8.742 / 10.000', pct: 0.87, icon: 'footprints', color: '#7CB342', target: 'progress' },
    { key: 'recovery', label: 'Toparlanma', value: 'İyi', pct: 0.81, icon: 'heart', color: '#9575CD', target: 'sleep' },
    { key: 'mood', label: 'Günün Özeti', value: 'Hedefin %78’i', pct: 0.78, icon: 'smile', color: '#F4A24C', target: 'progress' },
  ],
};

export const nutrition = {
  calorieGoal: 2200,
  calorieIn: 1680,
  macros: [
    { key: 'protein', label: 'Protein', value: 128, goal: 160, color: '#7CB342' },
    { key: 'carb', label: 'Karbonhidrat', value: 188, goal: 250, color: '#F4A24C' },
    { key: 'fat', label: 'Yağ', value: 56, goal: 70, color: '#FF7043' },
  ],
  meals: [
    { type: 'Kahvaltı', name: 'Yulaf Ezmesi + Meyve', kcal: 420, emoji: '🥣', color: '#EAF4DC' },
    { type: 'Öğle Yemeği', name: 'Izgara Tavuk + Kinoa Salatası', kcal: 540, emoji: '🍗', color: '#FCEBD6' },
    { type: 'Akşam Yemeği', name: 'Somon + Buhar Sebze', kcal: 520, emoji: '🐟', color: '#E3F0FB' },
    { type: 'Ara Öğün', name: 'Yoğurt + Badem', kcal: 200, emoji: '🥛', color: '#F1ECF8' },
  ],
  seasonalTip: 'Yaz Mevsimi Salatası — taze ve hafif tariflerle formda kal!',
  water: { current: 2.1, goal: 2.5, glasses: 8, filled: 7 },
};

export const sleep = {
  duration: '7s 32dk',
  quality: 'İyi',
  bedtime: '23:15',
  wake: '06:47',
  // gece boyu uyku evresi grafiği (mor kart)
  curve: [30, 55, 40, 70, 50, 80, 45, 60, 35, 50, 25, 40],
  recoveryScore: 81,
  restingHR: 54,
  restingHRTrend: [58, 57, 56, 55, 56, 54, 54],
  stress: 'Orta',
  stressLevel: 0.45,
  mood: 'İyi',
  hrv: 72,
  battery: 68,
  recommendation:
    'Bugün hafif kardiyo öneririz; vücudun toparlanmaya hazır ama tam dinlenmemiş.',
};

export const strength = {
  tabs: ['Planım', 'Keşfet', 'Geçmiş'],
  todayName: 'Göğüs + Triceps',
  duration: '60 dk',
  level: 'Orta Seviye',
  exercises: [
    { no: 1, name: 'Bench Press', detail: '4 set x 8 tekrar', weight: '60 kg', done: true, alt: 'Dumbbell Press' },
    { no: 2, name: 'Incline Dumbbell Press', detail: '4 set x 10 tekrar', weight: '22 kg', done: false, alt: 'Incline Machine Press' },
    { no: 3, name: 'Cable Fly', detail: '3 set x 12 tekrar', weight: '15 kg', done: false, alt: 'Pec Deck' },
    { no: 4, name: 'Triceps Pushdown', detail: '3 set x 12 tekrar', weight: '20 kg', done: false, alt: 'Overhead Extension' },
  ],
  weeklyVolume: [42, 55, 38, 60, 48, 70, 30], // Pzt..Paz
  volumeChange: '+12%',
  overloadTip: 'Geçen sefer Bench Press 60kg x 8 → bugün 62.5kg x 6–8 dene.',
};

export const cardio = {
  types: ['Koşu', 'Yürüyüş', 'Bisiklet', 'HIIT'],
  title: 'Açık Hava Koşusu',
  distance: '5.23',
  unit: 'km',
  duration: '32:45',
  kcal: 412,
  avgHR: 152,
  // basit rota şekli (placeholder polyline noktaları, 0-100 koordinat)
  zones: [
    { z: 'Z5', name: 'Maksimum', time: '6 dk', pct: 10, color: '#E53935' },
    { z: 'Z4', name: 'Sert', time: '12 dk', pct: 20, color: '#FB8C00' },
    { z: 'Z3', name: 'Tempo', time: '12 dk', pct: 30, color: '#FDD835' },
    { z: 'Z2', name: 'Hafif', time: '10 dk', pct: 20, color: '#7CB342' },
    { z: 'Z1', name: 'Isınma', time: '6 dk', pct: 10, color: '#42A5F5' },
  ],
};

export const progress = {
  filters: ['Hafta', 'Ay', '3 Ay', 'Yıl'],
  metrics: [
    { label: 'Vücut Ağırlığı', value: '-1.8 kg', sub: 'son 30 gün', color: '#7CB342', data: [63, 62.6, 62.4, 62, 61.7, 61.4, 61], up: false },
    { label: 'Vücut Yağ Oranı', value: '-2.4%', sub: 'son 30 gün', color: '#FF7043', data: [24, 23.6, 23.2, 22.8, 22.4, 22, 21.6], up: false },
    { label: 'Antrenman Sıklığı', value: '18 / 24', sub: '%75', color: '#9575CD', data: [3, 4, 4, 5, 3, 4, 5], up: true, bars: true },
    { label: 'Su Tüketimi', value: '%84', sub: 'ortalama', color: '#42A5F5', data: [2.1, 2.3, 2.0, 2.5, 2.2, 2.4, 2.1], up: true, bars: true },
    { label: 'Uyku Süresi', value: '7s 12dk', sub: 'ortalama', color: '#9575CD', data: [6.8, 7.2, 7.0, 7.5, 6.9, 7.3, 7.2], up: true },
    { label: 'Kardiyo', value: '14 seans', sub: '+11%', color: '#F4A24C', data: [2, 3, 2, 4, 3, 4, 3], up: true, bars: true },
    { label: 'Toparlanma Skoru', value: '81', sub: 'ortalama', color: '#7CB342', data: [72, 75, 73, 80, 78, 82, 81], up: true },
    { label: 'Bel Çevresi', value: '-2.3 cm', sub: 'son 30 gün', color: '#FF7043', data: [82, 81.5, 81, 80.5, 80.2, 80, 79.7], up: false },
  ],
  summary: [
    'Bu ay 18 kez antrenman yaptın 💪',
    'Kilo değişimi -1.8 kg',
    'Ortalama uyku 7s 12dk',
    'Kardiyo seansı: 14',
  ],
};

export const healthHub = [
  { label: 'Mobilite & Esneme', icon: 'move' },
  { label: 'Takviyeler', icon: 'package' },
  { label: 'İlaç Hatırlatıcı', icon: 'clock' },
  { label: 'Adet Takibi', icon: 'heart' },
  { label: 'Mindfulness & Nefes', icon: 'wind' },
  { label: 'Duruş Analizi', icon: 'user' },
  { label: 'Tansiyon Takibi', icon: 'activity' },
  { label: 'Alışkanlık Hatırlatıcıları', icon: 'check-circle' },
];

export const reminders = [
  { text: 'Su içmeyi unutma 💧 — hedefe 2 bardak daha.', time: '14:30' },
  { text: 'Akşam takviyeni almayı unutma 🟢', time: '20:00' },
  { text: 'Uyku için ekranı bırakma zamanı 🌙', time: '22:30' },
];

export const quickActions = [
  { label: 'Antrenman Başlat', icon: 'dumbbell', target: 'strength', color: '#FF7043' },
  { label: 'Öğün Ekle', icon: 'apple', target: 'nutrition', color: '#7CB342' },
  { label: 'Su Ekle', icon: 'droplet', target: 'nutrition', color: '#42A5F5' },
  { label: 'Kilo Ekle', icon: 'trending-up', target: 'progress', color: '#9575CD' },
  { label: 'Uyku Gir', icon: 'moon', target: 'sleep', color: '#9575CD' },
  { label: 'Kardiyo Ekle', icon: 'activity', target: 'cardio', color: '#F4A24C' },
];
