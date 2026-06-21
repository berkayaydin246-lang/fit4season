// Fit 4 Seasons — Tekrar kullanılabilir UI bileşenleri
import React from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  ViewStyle, TextStyle, StyleProp, Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Circle, Path, Rect, Defs, LinearGradient as SvgGradient, Stop } from 'react-native-svg';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, radius, space, shadow, font } from './theme';

/* ---------------- Icon ---------------- */
type IconDef = { set: 'feather' | 'mci'; name: string };
const ICONS: Record<string, IconDef> = {
  droplet: { set: 'feather', name: 'droplet' },
  moon: { set: 'feather', name: 'moon' },
  apple: { set: 'mci', name: 'food-apple-outline' },
  dumbbell: { set: 'mci', name: 'dumbbell' },
  activity: { set: 'feather', name: 'activity' },
  footprints: { set: 'mci', name: 'shoe-print' },
  heart: { set: 'feather', name: 'heart' },
  smile: { set: 'feather', name: 'smile' },
  'trending-up': { set: 'feather', name: 'trending-up' },
  'trending-down': { set: 'feather', name: 'trending-down' },
  move: { set: 'feather', name: 'move' },
  package: { set: 'feather', name: 'package' },
  clock: { set: 'feather', name: 'clock' },
  wind: { set: 'feather', name: 'wind' },
  user: { set: 'feather', name: 'user' },
  'check-circle': { set: 'feather', name: 'check-circle' },
  home: { set: 'feather', name: 'home' },
  calendar: { set: 'feather', name: 'calendar' },
  'bar-chart': { set: 'feather', name: 'bar-chart-2' },
  settings: { set: 'feather', name: 'settings' },
  bell: { set: 'feather', name: 'bell' },
  plus: { set: 'feather', name: 'plus' },
  edit: { set: 'feather', name: 'edit-2' },
  check: { set: 'feather', name: 'check' },
  flame: { set: 'mci', name: 'fire' },
  timer: { set: 'feather', name: 'clock' },
  leaf: { set: 'mci', name: 'leaf' },
  sun: { set: 'feather', name: 'sun' },
  snow: { set: 'mci', name: 'snowflake' },
  lock: { set: 'feather', name: 'lock' },
  star: { set: 'feather', name: 'star' },
};

export function Icon({ name, size = 20, color = colors.text }: { name: string; size?: number; color?: string }) {
  const def = ICONS[name] || { set: 'feather' as const, name: 'circle' };
  if (def.set === 'mci') return <MaterialCommunityIcons name={def.name as any} size={size} color={color} />;
  return <Feather name={def.name as any} size={size} color={color} />;
}

/* ---------------- Screen ---------------- */
export function Screen({ children, bg = colors.bg }: { children: React.ReactNode; bg?: string }) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: bg }} edges={['top']}>
      {children}
    </SafeAreaView>
  );
}

export function Body({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return (
    <ScrollView
      contentContainerStyle={[{ padding: space.xl, paddingBottom: 110 }, style]}
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  );
}

/* ---------------- Header ---------------- */
export function Header({
  title, onBack, right, subtitle,
}: { title: string; onBack?: () => void; right?: React.ReactNode; subtitle?: string }) {
  return (
    <View style={s.header}>
      <View style={{ width: 40 }}>
        {onBack && (
          <TouchableOpacity onPress={onBack} hitSlop={10} style={s.iconBtn}>
            <Feather name="chevron-left" size={24} color={colors.text} />
          </TouchableOpacity>
        )}
      </View>
      <View style={{ flex: 1, alignItems: 'center' }}>
        <Text style={font.title}>{title}</Text>
        {subtitle ? <Text style={font.small}>{subtitle}</Text> : null}
      </View>
      <View style={{ width: 40, alignItems: 'flex-end' }}>{right}</View>
    </View>
  );
}

/* ---------------- Card ---------------- */
export function Card({ children, style, onPress }: { children: React.ReactNode; style?: StyleProp<ViewStyle>; onPress?: () => void }) {
  const content = <View style={[s.card, style]}>{children}</View>;
  if (onPress) return <TouchableOpacity activeOpacity={0.85} onPress={onPress}>{content}</TouchableOpacity>;
  return content;
}

export function SectionTitle({ children, right }: { children: React.ReactNode; right?: React.ReactNode }) {
  return (
    <View style={s.sectionTitle}>
      <Text style={font.h3}>{children}</Text>
      {right}
    </View>
  );
}

/* ---------------- Ring (SVG) ---------------- */
export function Ring({
  size = 120, strokeWidth = 10, progress, color, track = colors.track, children,
}: {
  size?: number; strokeWidth?: number; progress: number; color: string;
  track?: string; children?: React.ReactNode;
}) {
  const r = (size - strokeWidth) / 2;
  const c = 2 * Math.PI * r;
  const p = Math.max(0, Math.min(1, progress));
  const offset = c * (1 - p);
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
        <Circle cx={size / 2} cy={size / 2} r={r} stroke={track} strokeWidth={strokeWidth} fill="none" />
        <Circle
          cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={strokeWidth} fill="none"
          strokeDasharray={c} strokeDashoffset={offset} strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <View style={{ alignItems: 'center', justifyContent: 'center' }}>{children}</View>
    </View>
  );
}

/* ---------------- Sparkline (SVG) ---------------- */
export function Sparkline({
  data, color, width = 110, height = 44, fill = true,
}: { data: number[]; color: string; width?: number; height?: number; fill?: boolean }) {
  if (!data.length) return null;
  const max = Math.max(...data), min = Math.min(...data);
  const range = max - min || 1;
  const pad = 3;
  const pts = data.map((d, i) => {
    const x = (i / (data.length - 1)) * (width - pad * 2) + pad;
    const y = height - pad - ((d - min) / range) * (height - pad * 2);
    return [x, y];
  });
  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
  const area = `${line} L ${width - pad} ${height} L ${pad} ${height} Z`;
  return (
    <Svg width={width} height={height}>
      {fill && <Path d={area} fill={color} opacity={0.12} />}
      <Path d={line} stroke={color} strokeWidth={2.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

/* ---------------- BarChart (SVG) ---------------- */
export function BarChart({
  data, color, width = 320, height = 120, labels, highlight = -1,
}: { data: number[]; color: string; width?: number; height?: number; labels?: string[]; highlight?: number }) {
  const max = Math.max(...data) || 1;
  const n = data.length;
  const gap = 10;
  const barW = (width - gap * (n - 1)) / n;
  return (
    <View>
      <Svg width={width} height={height}>
        {data.map((d, i) => {
          const h = (d / max) * (height - 6);
          const x = i * (barW + gap);
          const y = height - h;
          const isHi = i === highlight;
          return (
            <Rect
              key={i} x={x} y={y} width={barW} height={h} rx={6}
              fill={color} opacity={isHi ? 1 : 0.45}
            />
          );
        })}
      </Svg>
      {labels && (
        <View style={{ flexDirection: 'row', width, marginTop: 6 }}>
          {labels.map((l, i) => (
            <Text key={i} style={[font.small, { width: barW + gap, textAlign: 'center', fontSize: 11 }]}>{l}</Text>
          ))}
        </View>
      )}
    </View>
  );
}

/* ---------------- Progress bar (linear) ---------------- */
export function ProgressBar({ progress, color, height = 8 }: { progress: number; color: string; height?: number }) {
  return (
    <View style={{ height, borderRadius: height / 2, backgroundColor: colors.track, overflow: 'hidden' }}>
      <View style={{ width: `${Math.min(100, progress * 100)}%`, height: '100%', backgroundColor: color, borderRadius: height / 2 }} />
    </View>
  );
}

/* ---------------- Pills / Segments ---------------- */
export function PillRow({
  items, active, onChange, activeColor = colors.green,
}: { items: string[]; active: number; onChange: (i: number) => void; activeColor?: string }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
      {items.map((it, i) => {
        const on = i === active;
        return (
          <TouchableOpacity
            key={it} onPress={() => onChange(i)}
            style={[s.pill, on ? { backgroundColor: activeColor } : { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border }]}
          >
            <Text style={[font.label, { color: on ? '#fff' : colors.textMuted, fontWeight: '600' }]}>{it}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

export function SegmentTabs({
  items, active, onChange, color = colors.green,
}: { items: string[]; active: number; onChange: (i: number) => void; color?: string }) {
  return (
    <View style={s.segments}>
      {items.map((it, i) => {
        const on = i === active;
        return (
          <TouchableOpacity key={it} style={{ flex: 1, alignItems: 'center', paddingVertical: 10 }} onPress={() => onChange(i)}>
            <Text style={{ fontSize: 14, fontWeight: on ? '700' : '500', color: on ? color : colors.textMuted }}>{it}</Text>
            {on && <View style={{ height: 3, width: 28, borderRadius: 2, backgroundColor: color, marginTop: 6 }} />}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

/* ---------------- Buttons ---------------- */
export function PrimaryButton({ label, onPress, color = colors.green, icon, style }: { label: string; onPress?: () => void; color?: string; icon?: string; style?: StyleProp<ViewStyle> }) {
  return (
    <TouchableOpacity activeOpacity={0.9} onPress={onPress} style={[s.btn, { backgroundColor: color }, style]}>
      {icon && <Icon name={icon} size={18} color="#fff" />}
      <Text style={[s.btnText, { color: '#fff' }]}>{label}</Text>
    </TouchableOpacity>
  );
}
export function SecondaryButton({ label, onPress, icon }: { label: string; onPress?: () => void; icon?: string }) {
  return (
    <TouchableOpacity activeOpacity={0.9} onPress={onPress} style={[s.btn, { backgroundColor: colors.card, borderWidth: 1.5, borderColor: colors.border }]}>
      {icon && <Icon name={icon} size={18} color={colors.text} />}
      <Text style={[s.btnText, { color: colors.text }]}>{label}</Text>
    </TouchableOpacity>
  );
}
export function TextButton({ label, onPress, color = colors.green }: { label: string; onPress?: () => void; color?: string }) {
  return (
    <TouchableOpacity onPress={onPress} hitSlop={8}>
      <Text style={{ color, fontWeight: '600', fontSize: 14 }}>{label}</Text>
    </TouchableOpacity>
  );
}

/* ---------------- Gradient header banner ---------------- */
export function GradientBanner({ colors: g, children, style, radius: rad = radius.lg }: { colors: [string, string]; children: React.ReactNode; style?: StyleProp<ViewStyle>; radius?: number }) {
  return (
    <LinearGradient colors={g} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[{ borderRadius: rad, padding: space.xl }, style]}>
      {children}
    </LinearGradient>
  );
}

/* ---------------- Row helpers ---------------- */
export function Row({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[{ flexDirection: 'row', alignItems: 'center' }, style]}>{children}</View>;
}

export function Disclaimer({ text }: { text: string }) {
  return (
    <Row style={{ gap: 6, marginTop: space.lg, opacity: 0.7, alignItems: 'flex-start' }}>
      <Feather name="info" size={13} color={colors.textMuted} style={{ marginTop: 1 }} />
      <Text style={[font.small, { flex: 1, fontSize: 11 }]}>{text}</Text>
    </Row>
  );
}

/* ---------------- styles ---------------- */
const s = StyleSheet.create({
  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: space.xl, paddingVertical: space.md, paddingTop: space.sm,
  },
  iconBtn: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  card: {
    backgroundColor: colors.card, borderRadius: radius.lg, padding: space.lg,
    ...shadow.card,
  },
  sectionTitle: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: space.md, marginTop: space.sm },
  pill: { paddingHorizontal: 18, paddingVertical: 9, borderRadius: radius.pill },
  segments: { flexDirection: 'row', backgroundColor: colors.card, borderRadius: radius.md, padding: 2, ...shadow.card },
  btn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    height: 52, borderRadius: radius.md, paddingHorizontal: 20,
  },
  btnText: { fontSize: 15, fontWeight: '700' },
});

export { s as uiStyles };
