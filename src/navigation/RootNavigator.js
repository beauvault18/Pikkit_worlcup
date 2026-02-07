// Root navigator — auth gate
// Shows AuthStack if not signed in, TabNavigator if signed in

import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useAuth } from '../context/AuthContext';
import AuthStack from './AuthStack';
import TabNavigator from './TabNavigator';
import { colors } from '../constants/colors';

export default function RootNavigator() {
  // TODO: Re-enable auth gate once Firebase is configured
  // const { user, isLoading } = useAuth();
  //
  // if (isLoading) {
  //   return (
  //     <View style={styles.loading}>
  //       <ActivityIndicator size="large" color={colors.gold} />
  //     </View>
  //   );
  // }
  //
  // return user ? <TabNavigator /> : <AuthStack />;

  // Bypass auth for UI testing
  return <TabNavigator />;
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
});
