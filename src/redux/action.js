import {ADD_CONTENTS, ADD_BURNS, ADD_BURNS_IMAGE} from './actionTypes';

// action = {type: NOM_ACTION, payload: data}
export const fetchContentsAction = data => ({
  type: ADD_CONTENTS,
  payload: {
    data,
  },
});

export const fetchBurnsAction = data => ({
  type: ADD_BURNS,
  payload: {
    data,
  },
});

export const fetchBurnsImageAction = data => ({
  type: ADD_BURNS_IMAGE,
  payload: {
    data,
  },
});
