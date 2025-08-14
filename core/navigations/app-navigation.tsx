import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAppSelector } from '../store/hook';
import { RootState } from '../store';
import { HomeScreen } from '../../features/admin/home';
import LoginScreen from '../../features/auth/login-screen';


const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { token } = useAppSelector((state : RootState) => state.auth);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {token ? (
        <Stack.Screen name="Home" component={HomeScreen} />
      ) : (
        <Stack.Screen name="Login" component={LoginScreen} />
      )}
    </Stack.Navigator>
  );
}
