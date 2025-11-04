import { Action } from '@reduxjs/toolkit';
import { ADD_SCHEDULE, LOGIN_SUCCESS, LOGOUT } from '../actionTypes';
import { TSchedule } from '../../utils/Types';

export interface ICommonAction<T> extends Action {
  type: string;
  payload?: T;
  route?: any;
}

export type TUserReducerState = {
  isLogin: boolean;
  userCreds: {
    email: string;
    password: string;
  };
  schedule: TSchedule[];
};

const initialState: TUserReducerState = {
  isLogin: false,
  userCreds: {
    email: '',
    password: '',
  },
  schedule: [],
};

export default (
  state = initialState,
  action: ICommonAction<any>,
): TUserReducerState => {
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
    case LOGOUT:{
      return initialState
    }
    default:
      return state;
  }
};
