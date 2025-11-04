import constans from '../utils/constans';
import axios from 'axios';
import { TSchedule } from '../utils/Types';
import { Dispatch } from 'redux';
import { ADD_SCHEDULE } from '../store/actionTypes';
// import { GET_SCHEDULE } from "../store/actionTypes";

export const getSchedule = async (): Promise<TSchedule[]> => {
  try {
    const response = await axios.get(constans.BASE_URL + 'jadwalruangan');
    return Promise.resolve(response.data.data as TSchedule[]);
  } catch (err) {
    console.log(err);
    return Promise.reject([]);
  }
};

export const addSchedule = async (schedule: TSchedule, dispatch: Dispatch) => {
  dispatch({
    type: ADD_SCHEDULE,
    payload: schedule,
  });
};
