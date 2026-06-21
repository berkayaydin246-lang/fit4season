import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, font, space, radius, shadow, seasons, scoreColor } from '../theme';
import { Card, Ring, Icon, Row, GradientBanner } from '../ui';
import { user, today, quickActions } from '../data';

const season = seasons.spring; // aktif mevsim (mockup: 17 Mayıs → İlkbahar)

function StatCard({ item, onPress }: { item: typeof today.cards[number]; onPress: () => void }) {
  return (
    <TouchableOpacity activeOpacity={0.85} onPress={onPress} style={st.statCard}>
      <Row style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <View style={[st.iconWrap, { backgroundColor: item.color + '22' }]}>
          <Icon name={item.icon} size={18} color={item.color} />
        </View>
        <Ring size={40} strokeWidth={5} progress={item.pct} color={item.color}>
          <Text style={{ fontSize: 10, fontWeight: '700', color: item.color }}>{Math.round(item.pct * 100)}%</Text>
        </Ring>
      </Row>
      <Text style={[font.label, { marginTop: 10 }]}>{item.label}</Text>
      <Text style={[font.title, { fontSize: 15 }]} numberOfLines={1}>{item.value}</Text>
    </TouchableOpacity>
  );
}

export default function DashboardScreen({ navigation }: any) {
  const go = (target: string) => navigation.navigate(target);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['top']}>
      <ScrollView contentContainerStyle={{ padding: space.xl, paddingBottom: 110 }} showsVerticalScrollIndicator={false}>
        {/* Üst selamlama */}
        <Row style={{ justifyContent: 'space-between', marginBottom: space.lg }}>
          <View>
            <Text style={font.h2}>Merhaba, {user.name}! 👋</Text>
            <Text style={font.label}>{today.dateLabel}</Text>
          </View>
          <Row style={{ gap: 10 }}>
            <TouchableOpacity style={st.topIcon}><Icon name="bell" size={20} color={colors.text} /></TouchableOpacity>
            <View style={[st.seasonChip, { backgroundColor: season.soft }]}>
              <Text style={{ fontSize: 13 }}>{season.emoji}</Text>
              <Text style={{ fontSize: 12, fontWeight: '700', color: season.color }}>{season.short}</Text>
            </View>
          </Row>
        </Row>

        {/* Skor kartı */}
        <Card style={{ alignItems: 'center', paddingVertical: space.xxl }}>
          <Text style={[font.title, { alignSelf: 'flex-start' }]}>Bugünkü Durum</Text>
          <View style={{ marginVertical: space.lg }}>
            <Ring size={170} strokeWidth={14} progress={today.wellnessScore / 100} color={scoreColor(today.wellnessScore)}>
              <Text style={font.label}>Genel Skor</Text>
              <Text style={{ fontSize: 52, fontWeight: '800', color: colors.text, lineHeight: 56 }}>{today.wellnessScore}</Text>
            </Ring>
          </View>
          <Row style={{ gap: 6 }}>
            <Icon name="check-circle" size={16} color={colors.success} />
            <Text style={[font.body, { color: colors.success, fontWeight: '600' }]}>Harika gidiyorsun!</Text>
          </Row>
        </Card>

        {/* Mevsim önerisi */}
        <GradientBanner colors={season.gradient} style={{ marginTop: space.lg }}>
          <Row style={{ justifyContent: 'space-between' }}>
            <View style={{ flex: 1, paddingRight: 10 }}>
              <Text style={{ color: '#fff', fontWeight: '700', fontSize: 13, opacity: 0.9 }}>{season.emoji} Mevsim Önerisi</Text>
              <Text style={{ color: '#fff', fontWeight: '700', fontSize: 16, marginTop: 4 }}>{season.tagline}</Text>
              <Text style={{ color: '#fff', fontSize: 13, marginTop: 4, opacity: 0.95 }}>{season.training}</Text>
            </View>
            <TouchableOpacity style={st.bannerBtn} onPress={() => navigation.navigate('plan')}>
              <Text style={{ color: season.color, fontWeight: '700', fontSize: 13 }}>Planı Gör</Text>
            </TouchableOpacity>
          </Row>
        </GradientBanner>

        {/* Durum kartları grid */}
        <Text style={[font.h3, { marginTop: space.xl, marginBottom: space.md }]}>Bugünkü Sağlık Özeti</Text>
        <View style={st.grid}>
          {today.cards.map((c) => (
            <StatCard key={c.key} item={c} onPress={() => go(c.target)} />
          ))}
        </View>

        {/* Hızlı aksiyonlar */}
        <Text style={[font.h3, { marginTop: space.xl, marginBottom: space.md }]}>Hızlı Aksiyonlar</Text>
        <View style={st.grid}>
          {quickActions.slice(0, 4).map((q) => (
            <TouchableOpacity key={q.label} style={st.quick} activeOpacity={0.85} onPress={() => go(q.target)}>
              <View style={[st.iconWrap, { backgroundColor: q.color + '22' }]}>
                <Icon name={q.icon} size={18} color={q.color} />
              </View>
              <Text style={[font.body, { fontWeight: '600', flex: 1 }]}>{q.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const st = StyleSheet.create({
  topIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center', ...shadow.card },
  seasonChip: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 12, height: 40, borderRadius: radius.pill },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12 },
  statCard: { width: '48%', backgroundColor: colors.card, borderRadius: radius.lg, padding: space.lg, ...shadow.card },
  iconWrap: { width: 34, height: 34, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  bannerBtn: { backgroundColor: '#fff', paddingHorizontal: 14, height: 38, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center', alignSelf: 'center' },
  quick: { width: '48%', flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: colors.card, borderRadius: radius.lg, padding: space.md, ...shadow.card },
});
