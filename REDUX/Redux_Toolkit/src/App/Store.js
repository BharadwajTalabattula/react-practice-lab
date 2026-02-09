import { configureStore } from "@reduxjs/toolkit";
import CounterSlice from "../Features/CounterSlice";


let Store = configureStore({
    reducer :{
        counter : CounterSlice
    }
})



export default Store;