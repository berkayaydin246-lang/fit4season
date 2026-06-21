import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, font, space, radius, shadow } from '../theme';
import { Screen, Body, Header, Card, Row, Icon, PillRow, Sparkline, BarChart, SectionTitle } from '../ui';
import { progress } from '../data';

export default function ProgressScreen({ navigation }: any) {
  const [filter, setFilter] = useState(1); // Ay
  return (
    <Screen>
      <Header title="İlerleme" right={<Icon name="bar-chart" size={20} color={colors.text} />} />
      <Body>
        <PillRow items={progress.filters} active={filter} onChange={setFilter} activeColor={colors.green} />

        {/* Özet kartı */}
        <Card style={{ marginTop: space.lg }}>
          <SectionTitle>Bu Ayın Özeti</SectionTitle>
          {progress.summary.map((line, i) => (
            <Row key={i} style={{ gap: 10, marginBottom: i === progress.summary.length - 1 ? 0 : 10 }}>
              <View style={st.dot} />
              <Text style={[font.body, { flex: 1 }]}>{line}</Text>
            </Row>
          ))}
        </Card>

        {/* Metrik grid */}
        <View style={[st.grid, { marginTop: space.lg }]}>
          {progress.metrics.map((m) => (
            <View key={m.label} style={st.metricCard}>
              <Row style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Text style={[font.small, { flex: 1 }]} numberOfLines={1}>{m.label}</Text>
                <Icon name={m.up ? 'trending-up' : 'trending-down'} size={15} color={m.color} />
              </Row>
              <Text style={[font.h3, { marginTop: 4 }]}>{m.value}</Text>
              <Text style={font.small}>{m.sub}</Text>
              <View style={{ marginTop: 8, alignItems: 'center' }}>
                {m.bars
                  ? <BarChart data={m.data} color={m.color} width={130} height={46} />
                  : <Sparkline data={m.data} color={m.color} width={140} height={46} />}
              </View>
            </View>
          ))}
        </View>

        {/* Mevsimsel rapor */}
        <Card style={{ marginTop: space.lg, backgroundColor: colors.green + '12', borderWidth: 1, borderColor: colors.green + '30' }}>
          <Row style={{ gap: 10 }}>
            <Text style={{ fontSize: 20 }}>🌸</Text>
            <View style={{ flex: 1 }}>
              <Text style={[font.body, { fontWeight: '700' }]}>İlkbahar Reset İlerlemen</Text>
              <Text style={[font.small, { marginTop: 2 }]}>30 günde hedeflerinin %78’ini tamamladın. Harika gidiyorsun!</Text>
            </View>
          </Row>
        </Card>
      </Body>
    </Screen>
  );
}

const st = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12 },
  metricCard: { width: '48%', backgroundColor: colors.card, borderRadius: radius.lg, padding: space.lg, ...shadow.card },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.green, marginTop: 6 },
});
