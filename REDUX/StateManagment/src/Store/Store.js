
// Provider from react-reduc --> connect the store to the provider --> provide provide data to APp comp
// reducer 
//storage

import { combineReducers, createStore } from 'redux';
import { CountReducer } from '../Reducer/CountReducer';
import { UserReducer } from '../Reducer/UserReducer';

let reducer = combineReducers({count: CountReducer, name: UserReducer})
let store = createStore(reducer);


export default store