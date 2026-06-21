import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, font, space, radius, shadow } from '../theme';
import { Screen, Header, Card, Row, Icon, BarChart, SegmentTabs, SectionTitle, PrimaryButton } from '../ui';
import { strength } from '../data';

function RestTimer({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const [sec, setSec] = useState(90);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    if (sec <= 0) { setRunning(false); return; }
    const id = setInterval(() => setSec((x) => Math.max(0, x - 1)), 1000);
    return () => clearInterval(id);
  }, [running, sec]);

  const reset = () => { setRunning(false); setSec(90); };
  const mm = String(Math.floor(sec / 60)).padStart(2, '0');
  const ss = String(sec % 60).padStart(2, '0');

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={st.modalBg}>
        <View style={st.modalCard}>
          <Text style={font.h3}>Dinlenme Süresi</Text>
          <Text style={{ fontSize: 64, fontWeight: '800', color: colors.coral, marginVertical: 10 }}>{mm}:{ss}</Text>
          <Row style={{ gap: 12 }}>
            <TouchableOpacity style={[st.timerBtn, { backgroundColor: colors.coral }]} onPress={() => setRunning((r) => !r)}>
              <Icon name={running ? 'check' : 'plus'} size={20} color="#fff" />
              <Text style={st.timerBtnTxt}>{running ? 'Duraklat' : 'Başlat'}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[st.timerBtn, { backgroundColor: colors.track }]} onPress={reset}>
              <Text style={[st.timerBtnTxt, { color: colors.text }]}>Sıfırla</Text>
            </TouchableOpacity>
          </Row>
          <TouchableOpacity onPress={onClose} style={{ marginTop: 18 }}>
            <Text style={{ color: colors.textMuted, fontWeight: '600' }}>Kapat</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

export default function StrengthScreen({ navigation }: any) {
  const [tab, setTab] = useState(0);
  const [done, setDone] = useState(strength.exercises.map((e) => e.done));
  const [timer, setTimer] = useState(false);
  const completed = done.filter(Boolean).length;

  return (
    <Screen>
      <Header title="Antrenman" onBack={() => navigation.goBack()}
        right={<TouchableOpacity><Icon name="bell" size={20} color={colors.text} /></TouchableOpacity>} />
      <View style={{ paddingHorizontal: space.xl, paddingBottom: space.sm }}>
        <SegmentTabs items={strength.tabs} active={tab} onChange={setTab} color={colors.coral} />
      </View>

      <View style={{ flex: 1 }}>
        <View style={{ paddingHorizontal: space.xl, paddingBottom: 110 }}>
          {/* Bugünkü antrenman banner */}
          <LinearGradient colors={['#33373D', '#1F2227']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={st.banner}>
            <Row style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <View style={{ flex: 1 }}>
                <Text style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13 }}>Bugünkü Antrenman</Text>
                <Text style={{ color: '#fff', fontSize: 26, fontWeight: '800', marginTop: 4 }}>{strength.todayName}</Text>
                <Row style={{ gap: 8, marginTop: 8 }}>
                  <View style={st.tagDark}><Text style={st.tagTxt}>{strength.duration}</Text></View>
                  <View style={st.tagDark}><Text style={st.tagTxt}>{strength.level}</Text></View>
                </Row>
              </View>
              <View style={st.bannerIcon}><Icon name="dumbbell" size={30} color={colors.coral} /></View>
            </Row>
            <Row style={{ marginTop: 16, justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: 13 }}>{completed}/{strength.exercises.length} egzersiz tamamlandı</Text>
              <TouchableOpacity style={st.timerChip} onPress={() => setTimer(true)}>
                <Icon name="timer" size={15} color="#fff" />
                <Text style={{ color: '#fff', fontWeight: '600', fontSize: 13 }}>Dinlenme</Text>
              </TouchableOpacity>
            </Row>
          </LinearGradient>

          {/* Egzersiz listesi */}
          <SectionTitle>Egzersizler</SectionTitle>
          {strength.exercises.map((e, i) => (
            <Card key={e.no} style={{ marginBottom: 10, paddingVertical: space.md }}>
              <Row style={{ justifyContent: 'space-between' }}>
                <Row style={{ gap: 12, flex: 1 }}>
                  <View style={st.num}><Text style={{ fontWeight: '700', color: colors.textMuted }}>{e.no}</Text></View>
                  <View style={{ flex: 1 }}>
                    <Text style={[font.body, { fontWeight: '700' }]}>{e.name}</Text>
                    <Text style={font.small}>{e.detail} · {e.weight}</Text>
                    <Text style={[font.small, { color: colors.coral, marginTop: 2 }]}>↔ Alternatif: {e.alt}</Text>
                  </View>
                </Row>
                <TouchableOpacity
                  onPress={() => setDone((d) => d.map((v, idx) => (idx === i ? !v : v)))}
                  style={[st.check, done[i] ? { backgroundColor: colors.green, borderColor: colors.green } : {}]}
                >
                  {done[i] && <Icon name="check" size={16} color="#fff" />}
                </TouchableOpacity>
              </Row>
            </Card>
          ))}

          {/* Overload önerisi */}
          <Card style={{ backgroundColor: colors.coral + '12', borderWidth: 1, borderColor: colors.coral + '30', marginTop: 4 }}>
            <Row style={{ gap: 10 }}>
              <Icon name="trending-up" size={20} color={colors.coral} />
              <Text style={[font.body, { flex: 1, fontWeight: '500' }]}>{strength.overloadTip}</Text>
            </Row>
          </Card>

          {/* Haftalık hacim */}
          <SectionTitle right={<Text style={{ color: colors.green, fontWeight: '700' }}>{strength.volumeChange}</Text>}>
            Haftalık Hacim
          </SectionTitle>
          <Card>
            <BarChart data={strength.weeklyVolume} color={colors.coral} width={300} height={120}
              labels={['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz']} highlight={5} />
          </Card>

          <View style={{ marginTop: space.lg }}>
            <PrimaryButton label="Antrenmanı Bitir" color={colors.coral} icon="check" onPress={() => navigation.goBack()} />
          </View>
        </View>
      </View>

      <RestTimer visible={timer} onClose={() => setTimer(false)} />
    </Screen>
  );
}

const st = StyleSheet.create({
  banner: { borderRadius: radius.lg, padding: space.xl, ...shadow.card },
  bannerIcon: { width: 56, height: 56, borderRadius: 16, backgroundColor: 'rgba(255,112,67,0.18)', alignItems: 'center', justifyContent: 'center' },
  tagDark: { backgroundColor: 'rgba(255,255,255,0.14)', paddingHorizontal: 12, paddingVertical: 5, borderRadius: radius.pill },
  tagTxt: { color: '#fff', fontSize: 12, fontWeight: '600' },
  timerChip: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: colors.coral, paddingHorizontal: 14, paddingVertical: 8, borderRadius: radius.pill },
  num: { width: 30, height: 30, borderRadius: 10, backgroundColor: colors.track, alignItems: 'center', justifyContent: 'center' },
  check: { width: 30, height: 30, borderRadius: 15, borderWidth: 2, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  modalBg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', alignItems: 'center', justifyContent: 'center', padding: 30 },
  modalCard: { backgroundColor: '#fff', borderRadius: radius.xl, padding: space.xxl, alignItems: 'center', width: '100%' },
  timerBtn: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 24, height: 50, borderRadius: radius.md },
  timerBtnTxt: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
