import { useState } from "react";

export default function Counter() {
  let [count, setCount] = useState(0);

  function handleCount() {
    setCount(count + 1);
  }

  return (
    <>
      <div className="container w-25">
        <div className="card">
          <div className="class-head w-100">
            <h1> Counter</h1>
          </div>

          <div className="class-body">
            <h3>
              count:- <span>{count}</span>
            </h3>

            <div>
              <button className="btn btn-primary" onClick={handleCount}>
                Click me
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
