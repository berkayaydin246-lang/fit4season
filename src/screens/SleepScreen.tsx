import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, font, space, radius, shadow } from '../theme';
import { Screen, Body, Header, Card, Ring, Row, Icon, Sparkline, SectionTitle } from '../ui';
import { sleep } from '../data';

function MiniCard({ children, style }: any) {
  return <View style={[st.mini, style]}>{children}</View>;
}

export default function SleepScreen({ navigation }: any) {
  return (
    <Screen>
      <Header title="Uyku & Toparlanma" subtitle="17 Mayıs 2025" onBack={() => navigation.goBack()} />
      <Body>
        {/* Uyku kartı — mor gradient */}
        <LinearGradient colors={['#7E6BC4', '#9575CD']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={st.sleepCard}>
          <Row style={{ justifyContent: 'space-between' }}>
            <View>
              <Text style={st.lightLabel}>Uyku Süresi</Text>
              <Text style={st.bigWhite}>{sleep.duration}</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={st.lightLabel}>Uyku Kalitesi</Text>
              <Row style={{ gap: 5 }}>
                <Icon name="moon" size={16} color="#fff" />
                <Text style={[st.bigWhite, { fontSize: 22 }]}>{sleep.quality}</Text>
              </Row>
            </View>
          </Row>
          <View style={{ marginVertical: space.md, alignItems: 'center' }}>
            <Sparkline data={sleep.curve} color="#FFFFFF" width={300} height={70} />
          </View>
          <Row style={{ justifyContent: 'space-between' }}>
            <Text style={st.lightLabel}>{sleep.bedtime}</Text>
            <Text style={st.lightLabel}>{sleep.wake}</Text>
          </Row>
        </LinearGradient>

        {/* Toparlanma + Nabız */}
        <Row style={{ gap: 12, marginTop: space.lg }}>
          <MiniCard>
            <Text style={font.label}>Toparlanma Skoru</Text>
            <View style={{ alignItems: 'center', marginTop: 8 }}>
              <Ring size={92} strokeWidth={9} progress={sleep.recoveryScore / 100} color={colors.green}>
                <Text style={{ fontSize: 26, fontWeight: '800', color: colors.text }}>{sleep.recoveryScore}</Text>
              </Ring>
            </View>
          </MiniCard>
          <MiniCard>
            <Text style={font.label}>Dinlenik Nabız</Text>
            <Row style={{ alignItems: 'baseline', gap: 4, marginTop: 6 }}>
              <Text style={{ fontSize: 32, fontWeight: '800', color: colors.text }}>{sleep.restingHR}</Text>
              <Text style={font.label}>bpm</Text>
            </Row>
            <View style={{ marginTop: 8 }}>
              <Sparkline data={sleep.restingHRTrend} color={colors.coral} width={120} height={44} />
            </View>
          </MiniCard>
        </Row>

        {/* Stres + Ruh Hali */}
        <Row style={{ gap: 12, marginTop: 12 }}>
          <MiniCard>
            <Text style={font.label}>Stres Seviyesi</Text>
            <Text style={[font.h3, { marginTop: 6 }]}>{sleep.stress}</Text>
            <View style={[st.barTrack, { marginTop: 10 }]}>
              <View style={{ width: `${sleep.stressLevel * 100}%`, height: '100%', backgroundColor: colors.orange, borderRadius: 4 }} />
            </View>
          </MiniCard>
          <MiniCard>
            <Text style={font.label}>Ruh Hali</Text>
            <Row style={{ gap: 8, marginTop: 6, alignItems: 'center' }}>
              <Text style={[font.h3]}>{sleep.mood}</Text>
              <Text style={{ fontSize: 26 }}>😊</Text>
            </Row>
            <Text style={[font.small, { marginTop: 8 }]}>Bugün kendini iyi hissediyorsun</Text>
          </MiniCard>
        </Row>

        {/* Öneri */}
        <SectionTitle>Önerimiz</SectionTitle>
        <Card style={{ backgroundColor: colors.purple + '14', borderWidth: 1, borderColor: colors.purple + '33' }}>
          <Row style={{ gap: 14 }}>
            <View style={st.yogaIcon}><Text style={{ fontSize: 28 }}>🧘‍♀️</Text></View>
            <Text style={[font.body, { flex: 1, lineHeight: 20 }]}>{sleep.recommendation}</Text>
          </Row>
        </Card>

        {/* HRV + Vücut Pili */}
        <Row style={{ gap: 12, marginTop: 12 }}>
          <MiniCard>
            <Text style={font.label}>HRV</Text>
            <Row style={{ alignItems: 'baseline', gap: 4, marginTop: 6 }}>
              <Text style={{ fontSize: 30, fontWeight: '800', color: colors.text }}>{sleep.hrv}</Text>
              <Text style={font.label}>ms</Text>
            </Row>
          </MiniCard>
          <MiniCard>
            <Text style={font.label}>Vücut Pili</Text>
            <Row style={{ alignItems: 'baseline', gap: 4, marginTop: 6 }}>
              <Text style={{ fontSize: 30, fontWeight: '800', color: colors.text }}>{sleep.battery}</Text>
              <Text style={font.label}>/ 100</Text>
            </Row>
            <View style={[st.barTrack, { marginTop: 10 }]}>
              <View style={{ width: `${sleep.battery}%`, height: '100%', backgroundColor: colors.green, borderRadius: 4 }} />
            </View>
          </MiniCard>
        </Row>
      </Body>
    </Screen>
  );
}

const st = StyleSheet.create({
  sleepCard: { borderRadius: radius.lg, padding: space.xl, ...shadow.card },
  lightLabel: { color: 'rgba(255,255,255,0.85)', fontSize: 13, fontWeight: '500' },
  bigWhite: { color: '#fff', fontSize: 30, fontWeight: '800' },
  mini: { flex: 1, backgroundColor: colors.card, borderRadius: radius.lg, padding: space.lg, ...shadow.card },
  barTrack: { height: 8, borderRadius: 4, backgroundColor: colors.track, overflow: 'hidden' },
  yogaIcon: { width: 54, height: 54, borderRadius: 16, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
});
