import { ADD_BURNS } from "./actionTypes"

// action = {type: NOM_ACTION, payload: data}
export const fetchBurnsAction = (data) => ({
    type: ADD_BURNS,
    payload: {
        data,
    },
});