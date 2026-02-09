let initState = { array: [] };

export function TodoReducer(state = initState, action) {
  switch (action.type) {
    case "SUBMIT":
      if (action.payload.update) {
        let filtObj = state.array.filter(
          (obj) => obj.id != action.payload.update.id
        );
        return {
          ...state,
          array: [
            ...filtObj,
            { task: action.payload.input, id: action.payload.update.id },
          ],
        };
      } else {
        return {
          ...state,
          array: [
            ...state.array,
            { task: action.payload.input, id: Date.now() },
          ],
        };
      }

    case "UPDATE":
      return state;

    case "DELETE":
     
      return {...state, array:[...(state.array.filter((obj)=> obj.id != action.payload))]}
    default:
      return state
  }
}
