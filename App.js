// Main entry point
// Sets up navigation container and providers

import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import RootNavigator from './src/navigation/RootNavigator';
import { AuthProvider } from './src/context/AuthContext';
import { PicksProvider } from './src/context/PicksContext';
import { WorldCupProvider } from './src/context/WorldCupContext';
import { SocialProvider } from './src/context/SocialContext';
import { colors } from './src/constants/colors';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <PicksProvider>
          <WorldCupProvider>
          <SocialProvider>
          <NavigationContainer
            theme={{
              dark: true,
              colors: {
                primary: colors.primary,
                background: colors.background,
                card: colors.cardBackground,
                text: colors.textPrimary,
                border: colors.border,
                notification: colors.primary,
              },
              fonts: {
                regular: { fontFamily: 'System', fontWeight: '400' },
                medium: { fontFamily: 'System', fontWeight: '500' },
                bold: { fontFamily: 'System', fontWeight: '700' },
                heavy: { fontFamily: 'System', fontWeight: '800' },
              },
            }}
          >
            <StatusBar style="light" />
            <RootNavigator />
          </NavigationContainer>
          </SocialProvider>
          </WorldCupProvider>
        </PicksProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
