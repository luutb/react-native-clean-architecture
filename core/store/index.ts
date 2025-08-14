import { combineReducers, configureStore } from '@reduxjs/toolkit';
import authReducer from "./slices/auth/authSlice"
import appReducer from "./slices/app/appSlice"
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persistReducer, persistStore } from 'redux-persist';

const rootReducer = combineReducers({
    auth: authReducer,
    app: appReducer
    // thêm các slice khác
});

const persistConfig = {
    key: 'root',
    storage: AsyncStorage,
    whitelist: ['theme'],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: false,
        }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
