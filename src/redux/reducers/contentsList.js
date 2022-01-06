
import {ADD_CONTENTS} from '../actionTypes'
import {ADD_BURNS} from '../actionTypes'

const defaultState = []

export const contentsList = (state =defaultState, action) => {
    switch(action.type) {
        case ADD_CONTENTS:
            return action.payload.data
        default:
            return state
    }
}

export const burnsList = (state =defaultState, action) => {
    switch(action.type) {
        case ADD_BURNS:
            return action.payload.data
        default:
            return state
    }
}