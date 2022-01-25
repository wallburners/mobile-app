import {ADD_BURNS_IMAGE} from '../actionTypes';

const defaultState = [];

export const burnsImage = (state = defaultState, action) => {
  switch (action.type) {
    case ADD_BURNS_IMAGE:
      return action.payload.data;
    default:
      return state;
  }
};
