import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import { ActivityIndicator, View } from 'react-native';
import { useAppDispatch, useAppSelector } from './core/store/hook';
import { checkToken } from './core/store/slices/auth/authThunks';
import AppNavigator from './core/navigations/app-navigation';
import { persistor, store } from './core/store';
import { LoadingComponent } from './core/components';
import { PersistGate } from 'redux-persist/integration/react';

function Root() {
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.auth);

  useEffect(() => {
    dispatch(checkToken());
  }, [dispatch]);

  if (loading) {
    return (
      <LoadingComponent />
    );
  }

  return <AppNavigator />;
}

export default function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <NavigationContainer>
          <Root />
        </NavigationContainer>
      </PersistGate>
    </Provider>
  );
}
