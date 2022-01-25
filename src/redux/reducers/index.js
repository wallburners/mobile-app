import {combineReducers} from 'redux';
import {contentsList} from './contentsList';
import {burnsList} from './burnsList';

export default combineReducers({
  contentsList,
  burnsList,
});
