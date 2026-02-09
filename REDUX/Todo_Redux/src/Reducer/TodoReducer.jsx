import { createSlice } from "@reduxjs/toolkit";

let initState = [];
let TodoReducer = createSlice({
  name: "Todo",
  initialState: initState,
  reducers: {
    submit: (state, action) => {
      if (action.payload.update) {
        return [
          ...state.filter((item) => item.id !== action.payload.update),
          { task: action.payload.input, id: action.payload.update },
        ];
      } else {
        return [
          ...state,
          { task: action.payload.input, id: Math.floor(Date.now()) },
        ];
      }
    },
    update: (state) => {
      return [...state];
    },
    deleteTask: (state, action) => {
      return [...state.filter((item) => item.id !== action.payload.id)];
    },
  },
});

console.log(initState);
export let { submit, update, deleteTask } = TodoReducer.actions;
export default TodoReducer.reducer;
