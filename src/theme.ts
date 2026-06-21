// Fit 4 Seasons — Design tokens
// Tek kaynak: renk paleti, mevsim sistemi, spacing, radius, tipografi

export const colors = {
  green: '#7CB342',
  greenDark: '#5A9216',
  coral: '#FF7043',
  orange: '#F4A24C',
  purple: '#9575CD',
  blue: '#42A5F5',
  gray: '#BDBDBD',

  bg: '#F5F8F2',          // hafif yeşilimsi beyaz arka plan
  card: '#FFFFFF',
  text: '#2D3436',
  textMuted: '#8A8F98',
  border: '#ECEFE9',
  track: '#EEF1EC',       // progress track

  success: '#7CB342',
  warn: '#F4A24C',
  danger: '#FF7043',
  info: '#42A5F5',
  white: '#FFFFFF',
};

export type SeasonKey = 'spring' | 'summer' | 'autumn' | 'winter';

export interface Season {
  key: SeasonKey;
  name: string;
  short: string;
  tagline: string;
  goal: string;
  color: string;
  soft: string;          // açık ton (arka plan)
  gradient: [string, string];
  emoji: string;
  training: string;
  nutrition: string;
  recovery: string;
  habits: string[];
}

export const seasons: Record<SeasonKey, Season> = {
  spring: {
    key: 'spring',
    name: 'İlkbahar Reset',
    short: 'İlkbahar',
    tagline: 'Yenilen, hafifle, tazelen.',
    goal: 'Rutini yeniden başlat, vücudu tazele, disiplini kur.',
    color: '#7CB342',
    soft: '#EAF4DC',
    gradient: ['#A8D66B', '#7CB342'],
    emoji: '🌸',
    training: 'Hafif tam vücut, mobilite, yürüyüş',
    nutrition: 'Temiz öğünler, bol su, hafif tarifler',
    recovery: 'Nefes, esneme, zihin reseti',
    habits: ['Günde 8.000 adım', '2.5 L su', '10 dk mobilite', 'Erken uyku'],
  },
  summer: {
    key: 'summer',
    name: 'Yaz Cut',
    short: 'Yaz',
    tagline: 'Formda kal, enerjini artır.',
    goal: 'Yağ yak, yağsız kütleyi koru, yaza hazır ol.',
    color: '#FF7043',
    soft: '#FFE6DC',
    gradient: ['#FFB088', '#FF7043'],
    emoji: '☀️',
    training: 'Kardiyo, adım, vücut ağırlığı / gym',
    nutrition: 'Kalori kontrolü, yüksek protein, hafif tarifler',
    recovery: 'Hidrasyon, uyku, hafif germe',
    habits: ['Günde 10.000 adım', '3 L su', '4 kardiyo / hafta', 'Yüksek protein'],
  },
  autumn: {
    key: 'autumn',
    name: 'Sonbahar Rutin',
    short: 'Sonbahar',
    tagline: 'Rutin oluştur, disiplini kur.',
    goal: 'Yaz sonrası yapıya dön, sürdürülebilir disiplin kur.',
    color: '#F4A24C',
    soft: '#FCEBD6',
    gradient: ['#F8C078', '#F4A24C'],
    emoji: '🍂',
    training: 'Güç antrenmanında istikrar, dengeli kardiyo',
    nutrition: 'Meal prep, düzenli öğün, denge',
    recovery: 'Uyku düzeni, stres yönetimi',
    habits: ['Haftada 4 antrenman', 'Meal prep Pazar', 'Sabit uyku saati', 'Stres takibi'],
  },
  winter: {
    key: 'winter',
    name: 'Kış Güç',
    short: 'Kış',
    tagline: 'Güçlen, toparlan, dayan.',
    goal: 'Kas ve güç kazan, kontrollü kütle artışı, toparlanma.',
    color: '#9575CD',
    soft: '#E9E2F5',
    gradient: ['#B79CE0', '#9575CD'],
    emoji: '❄️',
    training: 'Progressive overload, ağır antrenman, az kardiyo',
    nutrition: 'Yüksek proteinli sıcak öğünler, kalori artışı',
    recovery: 'İyi uyku, toparlanma, bağışıklık desteği',
    habits: ['Progressive overload', 'Kalori +%10', '8 saat uyku', 'Haftada 2 kardiyo'],
  },
};

export const radius = { sm: 10, md: 14, lg: 20, xl: 28, pill: 999 };

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24, xxxl: 32 };

export const shadow = {
  card: {
    shadowColor: '#1A2A1A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  raised: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
};

export const font = {
  h1: { fontSize: 28, fontWeight: '700' as const, color: colors.text },
  h2: { fontSize: 22, fontWeight: '700' as const, color: colors.text },
  h3: { fontSize: 18, fontWeight: '600' as const, color: colors.text },
  title: { fontSize: 16, fontWeight: '600' as const, color: colors.text },
  body: { fontSize: 14, fontWeight: '400' as const, color: colors.text },
  label: { fontSize: 13, fontWeight: '500' as const, color: colors.textMuted },
  small: { fontSize: 12, fontWeight: '400' as const, color: colors.textMuted },
  big: { fontSize: 34, fontWeight: '700' as const, color: colors.text },
};

// skor rengini eşikle döndür
export const scoreColor = (v: number) =>
  v >= 80 ? colors.success : v >= 60 ? colors.warn : colors.danger;
