import { configureStore } from '@reduxjs/toolkit';
import TodoReducer  from '../Reducer/TodoReducer';

let Store = configureStore(
    {
        reducer:{
            todo : TodoReducer
        }
    }
)


export default Store;