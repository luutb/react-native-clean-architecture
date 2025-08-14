import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '../../features/admin/home';


export type MainStackParamList = {
    Home: undefined;
    Details: { id: number; title?: string };
};

const Stack = createNativeStackNavigator<MainStackParamList>();

export default function MainNavigator() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Home" component={HomeScreen} />
        </Stack.Navigator>
    );
}
