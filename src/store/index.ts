import { combineReducers, configureStore, Reducer } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import { persistStore } from 'redux-persist';
import userReducer, { TUserReducerState } from './reducers/userReducer';

import AsyncStorage from '@react-native-async-storage/async-storage';
import persistReducer from 'redux-persist/es/persistReducer';

const storeConfig = {
  key: 'root',
  storage: AsyncStorage,
};

export type TAllReducer = {
  userReducer: Reducer<TUserReducerState>;
};

const allReducer = combineReducers<TAllReducer>({ userReducer });

const appReducer = persistReducer(storeConfig, allReducer);

export const appStorage = configureStore({
  reducer: appReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
      immutableCheck: false,
    }),
});

export const appPersistor = persistStore(appStorage);

export type TAppState = ReturnType<typeof appStorage.getState>;
export type TAppDispatch = typeof appStorage.dispatch;

export const useAppDispatch = useDispatch.withTypes<TAppDispatch>();
export const useAppSelector = useSelector.withTypes<TAppState>();
