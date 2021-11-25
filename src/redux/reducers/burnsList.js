
import {ADD_BURNS} from '../actionTypes'

const defaultState = []

export const burnsList = (state =defaultState, action) => {
    switch(action.type) {
        case ADD_BURNS:
            return action.payload.data
        default:
            return state
    }
}