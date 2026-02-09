
let initState = {count : 0}
export function CountReducer(state = initState, action){

    switch (action.type){
        case 'INC':
            return {count : state.count + 1}
        case 'DEC':
            return {count : state.count > 0 ? state.count - 1 : 0}
        default:
        return state
    }
    
}