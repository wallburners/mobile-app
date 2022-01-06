import { ADD_CONTENTS } from "./actionTypes"
import { ADD_BURNS } from "./actionTypes"

// action = {type: NOM_ACTION, payload: data}
export const fetchContentsAction = (data) => ({
    type: ADD_CONTENTS,
    payload: {
        data,
    },
});

export const fetchBurnsAction = (data) => ({
    type: ADD_BURNS,
    payload: {
        data,
    },
});