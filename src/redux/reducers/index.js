import { combineReducers } from 'redux';

import { contentsList } from './contentsList';
import { burnsList } from './contentsList';

export default combineReducers({
    contentsList,
    burnsList,
});