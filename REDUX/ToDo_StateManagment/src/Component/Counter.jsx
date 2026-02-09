import { useDispatch, useSelector } from "react-redux";

export function Counter() {
  let {count, name} = useSelector(state => state);


  console.log(count.count);
  console.log(name.name);
  let dispatch = useDispatch();

  return (
    <>
 
      <div className="container mt-5">
        <div className="row">
          <div className="col-3">
            <div className="card">
              <div className="card-header">
           
            <h3>count: {count.count}</h3>
            <h3>Name : {name.name}</h3>
        
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-4">
                    <button
                      className="btn btn-secondary w-100"
                      onClick={() => dispatch({ type: "INC" })}
                    >
                      Inc
                    </button>
                  </div>
                  <div className="col-4">
                    <button
                      className="btn btn-secondary w-100"
                      onClick={() => dispatch({ type: "DEC" })}
                    >
                      DEC
                    </button>
                  </div>
                  <div className="col-4">
                    <button
                      className="btn btn-secondary w-100"
                      onClick={() => dispatch({ type: "UPDATE" })}
                    >
                      NAME
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </>
  );
}
