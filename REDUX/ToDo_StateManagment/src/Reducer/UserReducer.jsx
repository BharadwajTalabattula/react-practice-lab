
let initState = {name : "JIMMY"}

export function UserReducer(state = initState, action ){

    switch (action.type){
        case 'UPDATE':
            return {...state, name : 'SONY' }
        default:
        return state
    }

}