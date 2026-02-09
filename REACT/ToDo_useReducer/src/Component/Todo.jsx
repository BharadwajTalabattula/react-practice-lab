import { useReducer, useState } from "react";

export default function Todo() {
  let [input, setInput] = useState("");
  let [updated, setUpdated] = useState("");

  function handleInput(e) {
    setInput(e.target.value);
  }

  let initState = { array: [] };

  let [state, dispatch] = useReducer((state, action) => {
    switch (action.type) {
      case "ADD":
        if (updated) {
          let filtArr = state.array.filter((obj) => updated.id != obj.id);
          setUpdated("");
          setInput("");
          console.log(filtArr);
          return {
            ...state,
            array: [{ task: input, id: updated.id }, ...filtArr],
          };
        } else {
          setInput("");
          return {
            ...state,
            array: [
              ...state.array,
              { task: action.payload, id: Math.floor(Math.random() * 99 + 1) },
            ],
          };
        }

      case "UPDATE":
        setInput(state.array.find((obj) => action.payload == obj.id).task);
        setUpdated(state.array.find((obj) => action.payload == obj.id));
        return state;

      case "DELETE":
        return {
          ...state,
          array: [...state.array.filter((obj) => action.payload != obj.id)],
        };

      default:
        return state;
    }
  }, initState);

  return (
    <>
      <div className="container mt-5">
        <div className="row">
          <div className="col-4 ">
            <div className="row">
              <div className="col-10 m-auto">
                <div className="card">
                  <div className="card-header">
                    <label>Enter Task</label>
                    <input
                      className="w-100 mt-2"
                      value={input}
                      onChange={(e) => handleInput(e)}
                    />
                  </div>
                  <div className="card-body">
                    <button
                      className="btn btn-secondary w-100"
                      onClick={() => dispatch({ type: "ADD", payload: input })}
                    >
                      submit
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-8 bg-secondary-subtle rounded d-flex flex-wrap gap-1 p-2">
            {state.array.map((obj) => {
              let { task, id } = obj;
              return (
                <div key={id} className="card w-25 ">
                  <div className="card-header">
                    <h5>{task}</h5>
                  </div>
                  <div className="card-body">
                    <div className="row">
                      <div className="col-6">
                        <button
                          className="btn btn-secondary w-100"
                          onClick={() =>
                            dispatch({ type: "UPDATE", payload: id })
                          }
                        >
                          Update
                        </button>
                      </div>
                      <div className="col-6">
                        <button
                          className="btn btn-secondary w-100"
                          onClick={() =>
                            dispatch({ type: "DELETE", payload: id })
                          }
                        >
                          Delete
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
