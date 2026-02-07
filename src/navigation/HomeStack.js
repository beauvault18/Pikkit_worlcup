// Home navigation stack
// HomeScreen -> PickDetailScreen

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/HomeScreen';
import PickDetailScreen from '../screens/PickDetailScreen';

const Stack = createNativeStackNavigator();

export default function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeScreen" component={HomeScreen} />
      <Stack.Screen name="PickDetail" component={PickDetailScreen} />
    </Stack.Navigator>
  );
}
