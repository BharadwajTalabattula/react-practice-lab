
// Provider from react-reduc --> connect the store to the provider --> provide provide data to APp comp
// reducer 
//storage

import { createStore } from 'redux';
//import { CountReducer } from '../Reducer/CountReducer';
// import { UserReducer } from '../Reducer/UserReducer';
import { TodoReducer } from '../Reducer/TodoReducer';

// let reducer = combineReducers({count: CountReducer, name: UserReducer})
let store = createStore(TodoReducer);


export default store