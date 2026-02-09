import {createSlice} from '@reduxjs/toolkit';


let counterSlice = createSlice({
    name: 'counter' ,
    initialState : {count : 0},
    reducers : {
        increment : state=> ({...state, count : state.count +1}),
        decrement : state=> ({...state, count : state.count - 1}),
        rename : state => ({...state, count : 'Jimmy'})
    }
})

console.log(counterSlice)

export let { increment, decrement, rename } = counterSlice.actions;
export default counterSlice.reducer


