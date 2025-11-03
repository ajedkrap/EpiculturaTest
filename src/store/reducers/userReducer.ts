import { Action } from '@reduxjs/toolkit';
import { ADD_SCHEDULE, LOGIN_SUCCESS } from '../actionTypes';

export interface ICommonAction<T> extends Action {
  type: string;
  payload?: T;
  route?: any;
}

export type TUserReducerState = {
    isLogin: boolean,
    userCreds: {
        email: string,
        password: string
    },
    rooms : any[],
    schedule : any[]
}

const initialState = {
  isLogin: false,
  userCreds: {
    email: '',
    password: '',
  },
  rooms: [],
  schedule: [],
};

export default (state = initialState, action: ICommonAction<any>) => {
  switch (action.type) {
    case LOGIN_SUCCESS:
      return {
        ...state,
        isLogin: true,
        userCreds: action.payload,
      };
    case ADD_SCHEDULE:
      const newSchedule = [...state.schedule, action.payload];
      return {
        ...state,
        schedule: newSchedule,
      };
    default:
      return state;
  }
};
