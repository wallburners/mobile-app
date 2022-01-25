import {ADD_CONTENTS} from '../actionTypes';

const defaultState = [];

export const contentsList = (state = defaultState, action) => {
  switch (action.type) {
    case ADD_CONTENTS:
      return action.payload.data;
    default:
      return state;
  }
};
