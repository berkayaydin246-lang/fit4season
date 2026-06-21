import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Pressable } from 'react-native';
import { colors, font, space, radius } from '../theme';
import { Icon, Row } from '../ui';
import { quickActions } from '../data';

export default function QuickAddScreen({ navigation }: any) {
  const handle = (target: string) => {
    navigation.goBack();
    navigation.navigate(target);
  };
  return (
    <Pressable style={st.bg} onPress={() => navigation.goBack()}>
      <Pressable style={st.sheet} onPress={(e) => e.stopPropagation()}>
        <View style={st.handle} />
        <Text style={[font.h3, { textAlign: 'center', marginBottom: space.lg }]}>Ne eklemek istersin?</Text>
        <View style={st.grid}>
          {quickActions.map((q) => (
            <TouchableOpacity key={q.label} style={st.item} activeOpacity={0.8} onPress={() => handle(q.target)}>
              <View style={[st.icon, { backgroundColor: q.color + '1F' }]}>
                <Icon name={q.icon} size={24} color={q.color} />
              </View>
              <Text style={[font.small, { textAlign: 'center', color: colors.text, fontWeight: '600' }]}>{q.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <TouchableOpacity style={st.cancel} onPress={() => navigation.goBack()}>
          <Text style={{ color: colors.textMuted, fontWeight: '700' }}>Vazgeç</Text>
        </TouchableOpacity>
      </Pressable>
    </Pressable>
  );
}

const st = StyleSheet.create({
  bg: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: colors.bg, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl, padding: space.xl, paddingBottom: 36 },
  handle: { width: 44, height: 5, borderRadius: 3, backgroundColor: colors.border, alignSelf: 'center', marginBottom: space.lg },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 18 },
  item: { width: '30%', alignItems: 'center', gap: 8 },
  icon: { width: 60, height: 60, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  cancel: { marginTop: space.xl, height: 50, borderRadius: radius.md, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center' },
});
