import axios from 'axios';
import constans from '../utils/constans';
import { Dispatch } from 'redux';
import { LOGIN_SUCCESS, LOGOUT } from '../store/actionTypes';

export type TLoginPayload = {
  email: string;
  password: string;
};

export const login = async (payload: TLoginPayload, dispatch: Dispatch) => {
  try {
    const response = await axios.post(constans.BASE_URL + 'login', payload);
    dispatch({
      type: LOGIN_SUCCESS,
      payload: response.data,
    });

    return Promise.resolve(true);
  } catch (err) {
    console.log(err);
    return Promise.reject(false);
  }
};

export const logout = async (dispatch: Dispatch) => {
  dispatch({ type: LOGOUT });
};
