import React, { useRef, useState } from 'react';
import { View } from 'react-native';
import { Button, Text, TextField } from '../../core/components';
import { useAppDispatch } from '../../core/store/hook';
import { showLoading } from '../../core/store/slices/app/appSlice';

export default function LoginScreen() {

  const dispatch = useAppDispatch();
  const handleLogin = async () => {
    try {
      // await login(username, password);
      dispatch(showLoading())
    } catch (err) {
    }
  };

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: 'center' }}>
      <Text text="Xin chào" variant="subtitle" ellipsis />
      <TextField label='username' required type="floating" />
      <Button title={'TEST'} />
    </View>
  );
}
