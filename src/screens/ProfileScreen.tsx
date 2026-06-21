import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, font, space, radius, shadow } from '../theme';
import { Screen, Body, Header, Card, Row, Icon, SectionTitle, Disclaimer } from '../ui';
import { user, healthHub, reminders } from '../data';

const stats = [
  { label: 'Yaş', value: '28' },
  { label: 'Boy', value: '168 cm' },
  { label: 'Kilo', value: '61 kg' },
  { label: 'BMI', value: '21.6' },
];

export default function ProfileScreen({ navigation }: any) {
  return (
    <Screen>
      <Header title="Profil" right={<TouchableOpacity><Icon name="settings" size={20} color={colors.text} /></TouchableOpacity>} />
      <Body>
        {/* Profil kartı */}
        <Card>
          <Row style={{ gap: 14 }}>
            <LinearGradient colors={['#A8D66B', '#7CB342']} style={st.avatar}>
              <Text style={{ color: '#fff', fontWeight: '800', fontSize: 22 }}>SY</Text>
            </LinearGradient>
            <View style={{ flex: 1 }}>
              <Text style={font.h3}>{user.fullName}</Text>
              <Text style={font.small}>{user.membership}</Text>
              <Text style={[font.small, { marginTop: 2 }]}>{user.motto}</Text>
              <TouchableOpacity style={st.editBtn}>
                <Icon name="edit" size={13} color={colors.green} />
                <Text style={{ color: colors.green, fontWeight: '700', fontSize: 12 }}>Profili Düzenle</Text>
              </TouchableOpacity>
            </View>
          </Row>

          <Row style={{ justifyContent: 'space-between', marginTop: space.lg, paddingTop: space.lg, borderTopWidth: 1, borderTopColor: colors.border }}>
            {stats.map((sx) => (
              <View key={sx.label} style={{ alignItems: 'center', flex: 1 }}>
                <Text style={font.h3}>{sx.value}</Text>
                <Text style={font.small}>{sx.label}</Text>
              </View>
            ))}
          </Row>
        </Card>

        {/* Premium banner */}
        <TouchableOpacity activeOpacity={0.9}>
          <LinearGradient colors={['#FFB088', '#FF7043']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={st.premium}>
            <View style={{ flex: 1 }}>
              <Row style={{ gap: 6 }}>
                <Icon name="star" size={16} color="#fff" />
                <Text style={{ color: '#fff', fontWeight: '800', fontSize: 16 }}>Premium’a Yükselt</Text>
              </Row>
              <Text style={{ color: '#fff', fontSize: 12, marginTop: 3, opacity: 0.95 }}>Tüm mevsim planları, gelişmiş analiz ve reklamsız deneyim.</Text>
            </View>
            <View style={st.lockChip}><Icon name="lock" size={18} color={colors.coral} /></View>
          </LinearGradient>
        </TouchableOpacity>

        {/* Sağlık Merkezi */}
        <SectionTitle right={<Text style={[font.small, { color: colors.green, fontWeight: '600' }]}>Tümünü Gör ›</Text>}>Sağlık Merkezi</SectionTitle>
        <View style={st.grid}>
          {healthHub.map((h) => (
            <TouchableOpacity key={h.label} style={st.hub} activeOpacity={0.8}>
              <View style={st.hubIcon}><Icon name={h.icon} size={20} color={colors.green} /></View>
              <Text style={[font.small, { textAlign: 'center', color: colors.text }]} numberOfLines={2}>{h.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Hatırlatıcılar */}
        <SectionTitle>Günün Hatırlatıcıları</SectionTitle>
        <Card>
          {reminders.map((r, i) => (
            <Row key={i} style={{ gap: 12, marginBottom: i === reminders.length - 1 ? 0 : 14 }}>
              <View style={st.remIcon}><Icon name="bell" size={15} color={colors.purple} /></View>
              <Text style={[font.body, { flex: 1 }]}>{r.text}</Text>
              <Text style={font.small}>{r.time}</Text>
            </Row>
          ))}
        </Card>

        <Disclaimer text="Bu uygulama genel sağlık ve fitness rehberliği sunar, tıbbi tavsiye değildir. Sağlık sorununuz, sakatlık, gebelik veya özel beslenme ihtiyacınız varsa bir uzmana danışın." />
      </Body>
    </Screen>
  );
}

const st = StyleSheet.create({
  avatar: { width: 64, height: 64, borderRadius: 32, alignItems: 'center', justifyContent: 'center' },
  editBtn: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 8, alignSelf: 'flex-start', backgroundColor: colors.green + '18', paddingHorizontal: 12, paddingVertical: 6, borderRadius: radius.pill },
  premium: { flexDirection: 'row', alignItems: 'center', gap: 12, borderRadius: radius.lg, padding: space.lg, marginTop: space.lg },
  lockChip: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 14 },
  hub: { width: '23%', alignItems: 'center', gap: 6 },
  hubIcon: { width: 52, height: 52, borderRadius: 18, backgroundColor: colors.green + '15', alignItems: 'center', justifyContent: 'center' },
  remIcon: { width: 32, height: 32, borderRadius: 10, backgroundColor: colors.purple + '18', alignItems: 'center', justifyContent: 'center' },
});
