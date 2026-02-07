// Bottom tab navigation — Pikkit-style
// Flat black bar, subtle active indicator, 5 tabs

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';

import HomeStack from './HomeStack';
import AddPickScreen from '../screens/AddPickScreen';
import WorldCupStack from './WorldCupStack';
import SocialStack from './SocialStack';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

const TabIcon = ({ iconName, iconNameFocused, label, focused }) => (
  <View style={styles.tabIconContainer}>
    <Ionicons
      name={focused ? iconNameFocused : iconName}
      size={21}
      color={focused ? colors.primary : colors.textMuted}
    />
    <Text
      style={[styles.tabLabel, focused && styles.tabLabelFocused]}
      numberOfLines={1}
    >
      {label}
    </Text>
  </View>
);

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeStack}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              iconName="receipt-outline"
              iconNameFocused="receipt"
              label="Bets"
              focused={focused}
            />
          ),
        }}
      />
      <Tab.Screen
        name="AddPick"
        component={AddPickScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              iconName="add-circle-outline"
              iconNameFocused="add-circle"
              label="Add"
              focused={focused}
            />
          ),
        }}
      />
      <Tab.Screen
        name="WorldCup"
        component={WorldCupStack}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              iconName="trophy-outline"
              iconNameFocused="trophy"
              label="Cup"
              focused={focused}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Social"
        component={SocialStack}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              iconName="people-outline"
              iconNameFocused="people"
              label="Social"
              focused={focused}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              iconName="bar-chart-outline"
              iconNameFocused="bar-chart"
              label="Stats"
              focused={focused}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.background,
    borderTopColor: colors.border,
    borderTopWidth: StyleSheet.hairlineWidth,
    height: 78,
    paddingBottom: 22,
    paddingTop: 6,
    elevation: 0,
    shadowOpacity: 0,
  },
  tabIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 52,
  },
  tabLabel: {
    ...typography.tabLabel,
    color: colors.textMuted,
    marginTop: 3,
  },
  tabLabelFocused: {
    color: colors.primary,
    fontWeight: '600',
  },
});
