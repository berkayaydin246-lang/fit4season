import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { colors, font, space, radius, shadow } from '../theme';
import { Screen, Body, Header, Card, Row, Icon, PillRow, SectionTitle } from '../ui';
import { cardio } from '../data';

function RouteMap() {
  // placeholder koşu rotası (gerçek GPS yerine stilize edilmiş polyline)
  const d = 'M20 120 C 40 60, 90 70, 110 110 S 180 170, 220 120 S 290 50, 300 90';
  return (
    <View style={st.map}>
      <Svg width="100%" height={160} viewBox="0 0 320 160">
        <Path d={d} stroke={colors.coral} strokeWidth={5} fill="none" strokeLinecap="round" />
        <Circle cx={20} cy={120} r={7} fill="#fff" stroke={colors.green} strokeWidth={4} />
        <Circle cx={300} cy={90} r={7} fill="#fff" stroke={colors.coral} strokeWidth={4} />
      </Svg>
    </View>
  );
}

export default function CardioScreen({ navigation }: any) {
  const [type, setType] = useState(0);
  return (
    <Screen>
      <Header title="Kardiyo" onBack={() => navigation.goBack()}
        right={<Icon name="bell" size={20} color={colors.text} />} />
      <Body>
        <PillRow items={cardio.types} active={type} onChange={setType} activeColor={colors.coral} />

        {/* Ana kardiyo kartı */}
        <Card style={{ marginTop: space.lg, padding: space.lg }}>
          <Text style={font.label}>{cardio.title}</Text>
          <Row style={{ alignItems: 'baseline', gap: 6, marginTop: 2 }}>
            <Text style={{ fontSize: 44, fontWeight: '800', color: colors.text }}>{cardio.distance}</Text>
            <Text style={font.h3}>{cardio.unit}</Text>
          </Row>

          <RouteMap />

          <Row style={{ justifyContent: 'space-between', marginTop: space.md }}>
            <View style={st.metric}>
              <Icon name="clock" size={18} color={colors.textMuted} />
              <Text style={st.metricVal}>{cardio.duration}</Text>
              <Text style={font.small}>Süre</Text>
            </View>
            <View style={st.metric}>
              <Icon name="flame" size={18} color={colors.coral} />
              <Text style={st.metricVal}>{cardio.kcal}</Text>
              <Text style={font.small}>kcal</Text>
            </View>
            <View style={st.metric}>
              <Icon name="heart" size={18} color={colors.danger} />
              <Text style={st.metricVal}>{cardio.avgHR}</Text>
              <Text style={font.small}>Ort. bpm</Text>
            </View>
          </Row>
        </Card>

        {/* Nabız bölgeleri */}
        <SectionTitle>Nabız Bölgeleri</SectionTitle>
        <Card>
          {cardio.zones.map((z) => (
            <Row key={z.z} style={{ marginBottom: 14 }}>
              <View style={[st.zoneTag, { backgroundColor: z.color }]}><Text style={st.zoneTagTxt}>{z.z}</Text></View>
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Row style={{ justifyContent: 'space-between', marginBottom: 5 }}>
                  <Text style={[font.body, { fontWeight: '600' }]}>{z.name}</Text>
                  <Text style={font.small}>{z.time}</Text>
                </Row>
                <View style={st.zoneTrack}>
                  <View style={{ width: `${z.pct * 2.2}%`, height: '100%', backgroundColor: z.color, borderRadius: 4 }} />
                </View>
              </View>
              <Text style={[font.label, { width: 36, textAlign: 'right' }]}>{z.pct}%</Text>
            </Row>
          ))}
        </Card>

        <Card style={{ backgroundColor: colors.coral + '12', borderWidth: 1, borderColor: colors.coral + '30', marginTop: 6 }}>
          <Row style={{ gap: 10 }}>
            <Text style={{ fontSize: 18 }}>☀️</Text>
            <Text style={[font.body, { flex: 1, fontWeight: '500' }]}>
              Yaz mevsimi: bu hafta 4 açık hava kardiyosu öneriyoruz — yağ yakımını destekle, bol su iç.
            </Text>
          </Row>
        </Card>
      </Body>
    </Screen>
  );
}

const st = StyleSheet.create({
  map: { backgroundColor: '#EEF4EA', borderRadius: radius.md, marginTop: space.md, overflow: 'hidden', paddingVertical: 4 },
  metric: { alignItems: 'center', gap: 3, flex: 1 },
  metricVal: { fontSize: 18, fontWeight: '700', color: colors.text },
  zoneTag: { width: 34, height: 34, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  zoneTagTxt: { color: '#fff', fontWeight: '800', fontSize: 12 },
  zoneTrack: { height: 8, borderRadius: 4, backgroundColor: colors.track, overflow: 'hidden' },
});
