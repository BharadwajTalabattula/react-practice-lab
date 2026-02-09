import { useRef } from "react";

export function Uncontrolled() {
  let obj = useRef(null);

 obj.current.value  = 'Hello';
  

  return (
    <>
      <div className="container m-5">
        <div className="row ">
          <div className="col-3 m-auto">
            <div className="card">
              <div className="card-hader">
                <input
                  className="w-100"
                  
                  ref={obj}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
