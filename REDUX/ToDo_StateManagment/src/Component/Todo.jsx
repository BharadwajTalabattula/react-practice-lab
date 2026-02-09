import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";


export function Todo() {
  let state = useSelector((state) => state.array);
  let dispatch = useDispatch();

  let [input, setInput] = useState("");
  let [update, setUpdate] = useState(null);

  return (
    <>
      <div className="container mt-5">
        <div className="row">
          <div className="col-6">
            <div className="card w-50 m-auto">
              <div className="card-header">
                <label>Taskname:</label>
                <div>
                  <input
                    className="w-100"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                  />
                </div>
              </div>
              <div className="card-body">
                <button
                  className="btn btn-secondary"
                  onClick={() => {dispatch({ type: "SUBMIT", payload: {input : input, update : update} })
                  setInput('');
                  setUpdate('');
                
                }
                
                }
                >
                  Submit
                </button>
              </div>
            </div>
          </div>
          <div className="col-6">
            {state.map((obj) => {
              let { task, id } = obj;
              return (
                <div key={id} className="card">
                  <div className="card-header">
                    <h4>{task}</h4>
                  </div>
                  <div className="card-body">
                    <div className="row">
                      <div className="col-6">
                        <button
                          className="btn btn-secondary w-100"
                          onClick={() =>{
                            dispatch({ type: "UPDATE"})
                            setUpdate({task : task , id : id})
                            setInput(task)

                          }
                          }
                        >
                          update
                        </button>
                      </div>
                      <div className="col-6">
                        <button
                          className="btn btn-secondary w-100"
                          onClick={() =>
                            dispatch({ type: "DELETE", payload: obj.id })
                          }
                        >
                          delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
