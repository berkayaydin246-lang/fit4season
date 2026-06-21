import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, font, space, radius, shadow, seasons, SeasonKey } from '../theme';
import { Screen, Body, Header, Card, Row, Icon } from '../ui';

const ORDER: SeasonKey[] = ['spring', 'summer', 'autumn', 'winter'];

export default function PlanScreen({ navigation }: any) {
  const [sel, setSel] = useState<SeasonKey>('spring');
  const s = seasons[sel];

  return (
    <Screen>
      <Header title="Mevsimsel Planlayıcı"
        right={<Icon name="calendar" size={20} color={colors.text} />} />
      <Body>
        <Text style={[font.body, { color: colors.textMuted, marginBottom: space.lg, lineHeight: 20 }]}>
          Doğanın ritmine uyum sağla, hedeflerine her mevsimde ulaş.
        </Text>

        {/* Mevsim seçici */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 10, paddingBottom: 4 }}>
          {ORDER.map((k) => {
            const on = k === sel;
            const sk = seasons[k];
            return (
              <TouchableOpacity key={k} onPress={() => setSel(k)}
                style={[st.seasonPill, on ? { backgroundColor: sk.color } : { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border }]}>
                <Text style={{ fontSize: 15 }}>{sk.emoji}</Text>
                <Text style={{ fontWeight: '700', fontSize: 13, color: on ? '#fff' : colors.textMuted }}>{sk.short}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Aktif mevsim hero */}
        <LinearGradient colors={s.gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={st.hero}>
          <Text style={{ fontSize: 40 }}>{s.emoji}</Text>
          <Text style={st.heroTitle}>{s.name}</Text>
          <Text style={st.heroTag}>{s.tagline}</Text>

          <View style={st.heroBox}>
            <PlanRow icon="dumbbell" label="Antrenman" value={s.training} />
            <PlanRow icon="apple" label="Beslenme" value={s.nutrition} />
            <PlanRow icon="heart" label="Toparlanma" value={s.recovery} />
          </View>

          <TouchableOpacity style={st.heroBtn} onPress={() => navigation.navigate('strength')}>
            <Text style={{ color: s.color, fontWeight: '700', fontSize: 15 }}>Planı Görüntüle</Text>
          </TouchableOpacity>
        </LinearGradient>

        {/* Önerilen alışkanlıklar */}
        <Text style={[font.h3, { marginTop: space.xl, marginBottom: space.md }]}>Bu Mevsimin Alışkanlıkları</Text>
        <Card>
          {s.habits.map((h, i) => (
            <Row key={h} style={{ gap: 10, marginBottom: i === s.habits.length - 1 ? 0 : 12 }}>
              <View style={[st.habitCheck, { borderColor: s.color }]}>
                <Icon name="check" size={13} color={s.color} />
              </View>
              <Text style={[font.body, { flex: 1 }]}>{h}</Text>
            </Row>
          ))}
        </Card>

        {/* Diğer mevsim önizleme */}
        <Text style={[font.h3, { marginTop: space.xl, marginBottom: space.md }]}>Diğer Mevsimler</Text>
        <View style={st.grid}>
          {ORDER.filter((k) => k !== sel).map((k) => {
            const sk = seasons[k];
            return (
              <TouchableOpacity key={k} style={st.previewCard} activeOpacity={0.85} onPress={() => setSel(k)}>
                <LinearGradient colors={sk.gradient} style={st.previewGrad}>
                  <Text style={{ fontSize: 26 }}>{sk.emoji}</Text>
                </LinearGradient>
                <Text style={[font.body, { fontWeight: '700', marginTop: 8 }]}>{sk.name}</Text>
                <Text style={font.small} numberOfLines={2}>{sk.tagline}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </Body>
    </Screen>
  );
}

function PlanRow({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <Row style={{ gap: 10, marginBottom: 10, alignItems: 'flex-start' }}>
      <View style={st.planIcon}><Icon name={icon} size={16} color="#fff" /></View>
      <View style={{ flex: 1 }}>
        <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: 12, fontWeight: '600' }}>{label}</Text>
        <Text style={{ color: '#fff', fontSize: 14, fontWeight: '500' }}>{value}</Text>
      </View>
    </Row>
  );
}

const st = StyleSheet.create({
  seasonPill: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 16, height: 42, borderRadius: radius.pill },
  hero: { borderRadius: radius.xl, padding: space.xl, marginTop: space.lg, ...shadow.card },
  heroTitle: { color: '#fff', fontSize: 26, fontWeight: '800', marginTop: 8 },
  heroTag: { color: 'rgba(255,255,255,0.95)', fontSize: 14, marginTop: 2 },
  heroBox: { backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: radius.md, padding: space.lg, marginTop: space.lg },
  planIcon: { width: 30, height: 30, borderRadius: 9, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center' },
  heroBtn: { backgroundColor: '#fff', height: 50, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center', marginTop: space.lg },
  habitCheck: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12 },
  previewCard: { width: '48%', backgroundColor: colors.card, borderRadius: radius.lg, padding: space.md, ...shadow.card },
  previewGrad: { height: 70, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
});
