import { useReducer } from "react";


export function CountReducer(){

    let initState = {count : 0};


    let [state, dispatch] = useReducer((state, action)=>{

        switch (action.type) {
            case 'INC':
            return {count: state.count + 1 }
            case 'DEC':
            return {count: state.count > 0 ? state.count - 1 : 0}
            case 'RESET':
            return {count: 0}
            case 'INCBY':
            return {count: state.count + action.payload }
            default:
            return state

        }

    }, initState)


    return(
        <>
        <div className="container mt-5">
            <div className="row">
            <div className="col-3">
            <div className="card">
            <div className="card-header"><h3>Count: {state.count}</h3></div>
            <div className="card-body">
                <button className="btn btn-secondary me-2" onClick = {()=>dispatch({type : 'INC'})}>+</button>
                <button className="btn btn-secondary me-2" onClick = {()=>dispatch({type : 'DEC'})}>-</button>
                <button className="btn btn-secondary me-2" onClick = {()=>dispatch({type : 'RESET'})}>Reset</button>
                <button className="btn btn-secondary me-2" onClick = {()=>dispatch({type : 'INCBY', payload: 10})}>IncBy</button>
            </div>
            </div>
            </div>
            </div>

        </div>
        </>
    )
}