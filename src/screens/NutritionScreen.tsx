import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, font, space, radius, shadow } from '../theme';
import { Screen, Body, Header, Card, Ring, Row, Icon, SectionTitle, GradientBanner } from '../ui';
import { nutrition } from '../data';

export default function NutritionScreen({ navigation }: any) {
  const [glasses, setGlasses] = useState(nutrition.water.filled);
  const pct = nutrition.calorieIn / nutrition.calorieGoal;

  return (
    <Screen>
      <Header title="Beslenme" subtitle="17 Mayıs 2025" onBack={() => navigation.goBack()}
        right={<TouchableOpacity><Icon name="calendar" size={20} color={colors.text} /></TouchableOpacity>} />
      <Body>
        {/* Kalori özeti */}
        <SectionTitle>Kalori Özeti</SectionTitle>
        <Card>
          <Row style={{ justifyContent: 'space-between' }}>
            <Ring size={120} strokeWidth={12} progress={pct} color={colors.green}>
              <Text style={{ fontSize: 24, fontWeight: '800', color: colors.text }}>{nutrition.calorieIn.toLocaleString('tr-TR')}</Text>
              <Text style={font.small}>/ {nutrition.calorieGoal.toLocaleString('tr-TR')} kcal</Text>
            </Ring>
            <View style={{ flex: 1, paddingLeft: space.lg, gap: 14 }}>
              {nutrition.macros.map((m) => (
                <View key={m.key}>
                  <Row style={{ justifyContent: 'space-between', marginBottom: 5 }}>
                    <Row style={{ gap: 7 }}>
                      <View style={{ width: 9, height: 9, borderRadius: 5, backgroundColor: m.color }} />
                      <Text style={font.label}>{m.label}</Text>
                    </Row>
                    <Text style={[font.body, { fontWeight: '600', fontSize: 13 }]}>{m.value} / {m.goal}g</Text>
                  </Row>
                  <View style={st.track}>
                    <View style={[st.fill, { width: `${(m.value / m.goal) * 100}%`, backgroundColor: m.color }]} />
                  </View>
                </View>
              ))}
            </View>
          </Row>
        </Card>

        {/* Öğün planı */}
        <SectionTitle right={<Text style={[font.small, { color: colors.green, fontWeight: '600' }]}>Düzenle ›</Text>}>Öğün Planı</SectionTitle>
        {nutrition.meals.map((meal) => (
          <Card key={meal.type} style={{ marginBottom: 10, paddingVertical: space.md }}>
            <Row style={{ justifyContent: 'space-between' }}>
              <Row style={{ gap: 12, flex: 1 }}>
                <View style={[st.emoji, { backgroundColor: meal.color }]}>
                  <Text style={{ fontSize: 22 }}>{meal.emoji}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={font.label}>{meal.type}</Text>
                  <Text style={[font.body, { fontWeight: '600' }]} numberOfLines={1}>{meal.name}</Text>
                </View>
              </Row>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={[font.title, { fontSize: 15 }]}>{meal.kcal}</Text>
                <Text style={font.small}>kcal</Text>
              </View>
            </Row>
          </Card>
        ))}

        {/* Mevsim önerisi */}
        <GradientBanner colors={['#A8D66B', '#7CB342']} style={{ marginTop: space.sm }}>
          <Text style={{ color: '#fff', fontWeight: '700', fontSize: 13, opacity: 0.9 }}>🥗 Mevsim Önerisi</Text>
          <Text style={{ color: '#fff', fontWeight: '700', fontSize: 16, marginTop: 4 }}>{nutrition.seasonalTip}</Text>
        </GradientBanner>

        {/* Su takibi */}
        <SectionTitle right={<Text style={[font.small, { fontWeight: '600' }]}>{nutrition.water.current} / {nutrition.water.goal} L</Text>}>Su Takibi</SectionTitle>
        <Card>
          <Row style={{ justifyContent: 'space-between', flexWrap: 'wrap', rowGap: 10 }}>
            {Array.from({ length: nutrition.water.glasses }).map((_, i) => (
              <Icon key={i} name="droplet" size={26} color={i < glasses ? colors.blue : colors.track} />
            ))}
            <TouchableOpacity style={st.addWater} onPress={() => setGlasses((g) => Math.min(nutrition.water.glasses, g + 1))}>
              <Icon name="plus" size={18} color="#fff" />
            </TouchableOpacity>
          </Row>
          <Text style={[font.small, { marginTop: 12, textAlign: 'center' }]}>
            {glasses} bardak içildi · hedefe {Math.max(0, nutrition.water.glasses - glasses)} bardak kaldı
          </Text>
        </Card>
      </Body>
    </Screen>
  );
}

const st = StyleSheet.create({
  track: { height: 6, borderRadius: 3, backgroundColor: colors.track, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 3 },
  emoji: { width: 46, height: 46, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  addWater: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.blue, alignItems: 'center', justifyContent: 'center' },
});
