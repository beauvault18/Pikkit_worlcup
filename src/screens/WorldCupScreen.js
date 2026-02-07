// World Cup Hub — Material Top Tabs: Home | Groups | Bracket | Bets
// Pikkit-style: compact header, flat tab bar

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import WorldCupHomeScreen from './WorldCupHomeScreen';
import WorldCupGroupsScreen from './WorldCupGroupsScreen';
import WorldCupBracketScreen from './WorldCupBracketScreen';
import WorldCupBetsScreen from './WorldCupBetsScreen';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import { spacing } from '../constants/spacing';

const TopTab = createMaterialTopTabNavigator();

export default function WorldCupScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>World Cup</Text>
        <Text style={styles.subtitle}>USA / Canada / Mexico 2026</Text>
      </View>

      {/* Top Tabs */}
      <TopTab.Navigator
        screenOptions={{
          tabBarStyle: styles.tabBar,
          tabBarLabelStyle: styles.tabLabel,
          tabBarIndicatorStyle: styles.tabIndicator,
          tabBarActiveTintColor: colors.gold,
          tabBarInactiveTintColor: colors.textMuted,
        }}
      >
        <TopTab.Screen name="Home" component={WorldCupHomeScreen} />
        <TopTab.Screen name="Groups" component={WorldCupGroupsScreen} />
        <TopTab.Screen name="Bracket" component={WorldCupBracketScreen} />
        <TopTab.Screen name="Bets" component={WorldCupBetsScreen} />
      </TopTab.Navigator>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: spacing.headerPaddingBottom,
  },
  title: {
    ...typography.title,
    color: colors.gold,
  },
  subtitle: {
    ...typography.small,
    color: colors.textMuted,
    marginTop: 2,
  },
  tabBar: {
    backgroundColor: colors.background,
    elevation: 0,
    shadowOpacity: 0,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  tabLabel: {
    ...typography.caption,
  },
  tabIndicator: {
    backgroundColor: colors.gold,
    height: 2,
    borderRadius: 1,
  },
});
