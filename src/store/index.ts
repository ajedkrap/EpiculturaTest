import { combineReducers, configureStore } from '@reduxjs/toolkit';
// import { useDispatch, useSelector } from 'react-redux';
// import { persistStore } from 'redux-persist';
import userReducer from './reducers/userReducer';

// import AsyncStorage from '@react-native-async-storage/async-storage';
// import persistReducer from 'redux-persist/es/persistReducer';

export const userStore = configureStore({
  reducer: combineReducers({userReducer}),
});


