import { Dispatch } from "redux";
import constans from "../utils/constans";
import axios from "axios";
import { GET_SCHEDULE } from "../store/actionTypes";



export const getSchedule = async ( dispatch: Dispatch) => {
    try {
      const response = await axios.get(constans.BASE_URL + 'jadwalruangan');
      dispatch({
        type: GET_SCHEDULE,
        payload: response.data,
      });
  
      return Promise.resolve(true);
    } catch {
      return Promise.reject(false);
    }
  };
  