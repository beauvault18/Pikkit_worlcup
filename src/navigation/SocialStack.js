// Social navigation stack
// FriendsHub -> GroupDetail -> Chat / CommunityBracket / TeamFate / BracketLeaderboard

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import FriendsHubScreen from '../screens/FriendsHubScreen';
import GroupDetailScreen from '../screens/GroupDetailScreen';
import ChatScreen from '../screens/ChatScreen';
import CommunityBracketScreen from '../screens/CommunityBracketScreen';
import TeamFateScreen from '../screens/TeamFateScreen';
import BracketLeaderboardScreen from '../screens/BracketLeaderboardScreen';

const Stack = createNativeStackNavigator();

export default function SocialStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="FriendsHub" component={FriendsHubScreen} />
      <Stack.Screen name="GroupDetail" component={GroupDetailScreen} />
      <Stack.Screen name="Chat" component={ChatScreen} />
      <Stack.Screen name="CommunityBracket" component={CommunityBracketScreen} />
      <Stack.Screen name="TeamFate" component={TeamFateScreen} />
      <Stack.Screen name="BracketLeaderboard" component={BracketLeaderboardScreen} />
    </Stack.Navigator>
  );
}
