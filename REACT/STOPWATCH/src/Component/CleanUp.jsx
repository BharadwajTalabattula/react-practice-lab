import { useEffect, useState } from "react";

export default function CleanUp() {
  let [count, setCount] = useState(1200000);
  let [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    let id = setInterval(() => {
      setCount((prev) => prev - 100);
    }, 100);

    return () => {
      clearInterval(id);
    };
  }, [isRunning]);

  let ms =
    Math.floor((count / 10) % 100) <= 0
      ? `0${Math.floor((count / 10) % 100)}`
      : Math.floor((count / 10) % 100);
  let s =
    Math.floor((count / 1000) % 60) < 10
      ? `0${Math.floor((count / 1000) % 60)}`
      : Math.floor((count / 1000) % 60);
  let m =
    Math.floor((count / 60000) % 60) < 10
      ? `0${Math.floor((count / 60000) % 60)}`
      : Math.floor((count / 60000) % 60);

  return (
    <>
      <div className="container mt-5">
        <div className="card w-25">
          <div className="card-header">
            <h3>
              Time : <span>{m}</span>:<span>{s}</span>:<span>{ms}</span>
            </h3>
          </div>
          <div className="card-body d-flex gap-2">
            <button
              className="btn btn-secondary"
              onClick={() => setIsRunning(true)}
            >
              Start
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => setIsRunning(false)}
            >
              Stop
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => {
                setIsRunning(false);
                setCount(1200000);
              }}
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
