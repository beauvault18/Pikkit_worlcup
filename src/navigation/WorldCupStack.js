// World Cup navigation stack
// WorldCupScreen (hub) -> CommunityBracket / TeamFate / BracketLeaderboard

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WorldCupScreen from '../screens/WorldCupScreen';
import CommunityBracketScreen from '../screens/CommunityBracketScreen';
import TeamFateScreen from '../screens/TeamFateScreen';
import BracketLeaderboardScreen from '../screens/BracketLeaderboardScreen';

const Stack = createNativeStackNavigator();

export default function WorldCupStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="WorldCupHub" component={WorldCupScreen} />
      <Stack.Screen name="CommunityBracket" component={CommunityBracketScreen} />
      <Stack.Screen name="TeamFate" component={TeamFateScreen} />
      <Stack.Screen name="BracketLeaderboard" component={BracketLeaderboardScreen} />
    </Stack.Navigator>
  );
}
