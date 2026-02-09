
import { useDispatch, useSelector } from 'react-redux';
import  {increment, decrement, rename}  from '../Features/CounterSlice';

export default function Counter (){

  let counter =   useSelector(state => state.counter)
  let dispatch = useDispatch();
  console.log(counter.count);


    return (
        <>
        <div className="container mt-5">

            <div className="row">
                <div className="col-4 m-auto">
                    <div className="card">
                        <div className="card-header">
                            <h1>Count : {counter.count}</h1>
                        </div>
                        <div className="card-body">
                            <div className="row">
                                <div className="col-4 text-center">
                                    <button className="btn btn-secondary" onClick ={()=>dispatch(increment())}>INC</button>
                                </div>
                                <div className="col-4">
                                <button className="btn btn-secondary"  onClick ={()=>dispatch(decrement())}>DEC</button>
                                </div>
                                <div className="col-4">
                                <button className="btn btn-secondary" onClick ={()=>dispatch(rename())}>NAME</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
        </>
    )
}