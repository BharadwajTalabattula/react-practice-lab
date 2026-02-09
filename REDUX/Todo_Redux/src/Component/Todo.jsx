import { useSelector, useDispatch } from "react-redux";
import { submit, update, deleteTask } from "../Reducer/TodoReducer";
import { useState } from "react";

export function Todo() {
  let state = useSelector((state) => state.todo);
  let dispatch = useDispatch();

  let [input, setInput] = useState("");
  let [updateObj, setUpdateObj] = useState(null);

  console.log(state);
  return (
    <>
      <div className="container mt-5">
        <div className="row">
          <div className="col-4">
            <div className="card">
              <div className="card-header">
                <input
                  className="w-100"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                />
              </div>
              <div className="card-body">
                <button
                  className="btn btn-secondary"
                  onClick={() => {
                    dispatch(submit({ input: input, update: updateObj }));
                    setInput("");
                    setUpdateObj("");
                  }}
                >
                  submit
                </button>
              </div>
            </div>
          </div>
          <div className="col-8 d-flex flex-wrap gap-2">
            {state.map((obj) => {
              let { task, id } = obj;
              return (
                <div key={id} className="card w-25">
                  <div className="card-header">{task}</div>
                  <div className="card-body">
                    <div className="row">
                      <div className="col-6">
                        <button
                          className="btn btn-secondary w-100 "
                          onClick={() => {
                            dispatch(
                              update({
                                type: "update",
                                payload: { task: task, id: id },
                              })
                            );
                            setInput(task);
                            setUpdateObj(id);
                          }}
                        >
                          Update
                        </button>
                      </div>
                      <div className="col-6">
                        <button
                          className="btn btn-secondary  w-100 "
                          onClick={() => {
                            dispatch(deleteTask({ task: task, id: id }));
                          }}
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
