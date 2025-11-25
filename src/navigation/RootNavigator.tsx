/**
 * Root Navigator
 * Main navigation structure for the app
 */

import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {HomeScreen} from '@/screens/Home/HomeScreen';

export type RootStackParamList = {
  Home: undefined;
  Editor: {noteId?: string};
  Settings: undefined;
  // Add more routes as needed
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name="Home" component={HomeScreen} />
      {/* Add more screens here */}
    </Stack.Navigator>
  );
};
