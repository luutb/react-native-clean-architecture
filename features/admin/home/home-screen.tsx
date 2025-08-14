import React from 'react';
import { View, Text, Button } from 'react-native';

export default function HomeScreen() {

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>Xin chào! Bạn đã login.</Text>
            <Button title="Logout" />
        </View>
    );
}
