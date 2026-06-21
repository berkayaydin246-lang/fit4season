import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator, BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, shadow, radius } from './src/theme';
import { Icon } from './src/ui';

import DashboardScreen from './src/screens/DashboardScreen';
import PlanScreen from './src/screens/PlanScreen';
import ProgressScreen from './src/screens/ProgressScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import NutritionScreen from './src/screens/NutritionScreen';
import SleepScreen from './src/screens/SleepScreen';
import StrengthScreen from './src/screens/StrengthScreen';
import CardioScreen from './src/screens/CardioScreen';
import QuickAddScreen from './src/screens/QuickAddScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const TAB_META: Record<string, { label: string; icon: string }> = {
  dashboard: { label: 'Ana Sayfa', icon: 'home' },
  plan: { label: 'Plan', icon: 'calendar' },
  progress: { label: 'İlerleme', icon: 'bar-chart' },
  profile: { label: 'Profil', icon: 'user' },
};

function CustomTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  const renderTab = (routeIndex: number) => {
    const route = state.routes[routeIndex];
    const meta = TAB_META[route.name];
    const focused = state.index === routeIndex;
    const onPress = () => {
      const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
      if (!focused && !event.defaultPrevented) navigation.navigate(route.name);
    };
    return (
      <TouchableOpacity key={route.key} style={t.tab} onPress={onPress} activeOpacity={0.7}>
        <Icon name={meta.icon} size={22} color={focused ? colors.green : colors.textMuted} />
        <Text style={[t.tabLabel, { color: focused ? colors.green : colors.textMuted, fontWeight: focused ? '700' : '500' }]}>
          {meta.label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={[t.bar, { paddingBottom: Math.max(insets.bottom, 10), height: 64 + Math.max(insets.bottom, 10) }]}>
      {renderTab(0)}
      {renderTab(1)}
      {/* Ortadaki yükseltilmiş + butonu */}
      <View style={t.centerWrap}>
        <TouchableOpacity activeOpacity={0.9} style={t.fab} onPress={() => navigation.navigate('quickadd' as never)}>
          <Icon name="plus" size={28} color="#fff" />
        </TouchableOpacity>
      </View>
      {renderTab(2)}
      {renderTab(3)}
    </View>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="dashboard" component={DashboardScreen} />
      <Tab.Screen name="plan" component={PlanScreen} />
      <Tab.Screen name="progress" component={ProgressScreen} />
      <Tab.Screen name="profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

const navTheme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: colors.bg, card: colors.card, primary: colors.green },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <NavigationContainer theme={navTheme}>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="main" component={MainTabs} />
          <Stack.Screen name="nutrition" component={NutritionScreen} />
          <Stack.Screen name="sleep" component={SleepScreen} />
          <Stack.Screen name="strength" component={StrengthScreen} />
          <Stack.Screen name="cardio" component={CardioScreen} />
          <Stack.Screen
            name="quickadd"
            component={QuickAddScreen}
            options={{ presentation: 'transparentModal', animation: 'fade' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const t = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    alignItems: 'flex-start',
    paddingTop: 10,
    ...Platform.select({ android: { elevation: 12 }, default: {} }),
  },
  tab: { flex: 1, alignItems: 'center', gap: 3, paddingTop: 2 },
  tabLabel: { fontSize: 11 },
  centerWrap: { width: 70, alignItems: 'center' },
  fab: {
    width: 58, height: 58, borderRadius: 29, backgroundColor: colors.green,
    alignItems: 'center', justifyContent: 'center', marginTop: -28,
    ...shadow.raised,
  },
});
