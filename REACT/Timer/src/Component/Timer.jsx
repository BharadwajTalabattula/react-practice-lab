 import { useEffect, useState } from "react";
 
 export function Timer(){

    let [time, setTime] = useState('');

  useEffect(()=>{
    let count = 900000;

    setInterval(()=>{

        count -= 100;
        let m = Math.floor((count/60000) %60)
        let s = Math.floor((count/1000) %60)
        let ms = ((Math.floor((count/10) %60)) == 0 ? `0${Math.floor((count/10) %60)}` : Math.floor((count/10) %60))
        setTime(`${m}:${s}:${ms}`)

    }, 100)
  }, [])


console.log(time)
    return(
        <>
        <div className="container mt-5">
            <div className="row">
                <div className="col-3 m-auto">
                    <div className="card">
                        <div className="card-header">
                            <h1 className="text-center">{time}</h1>
                           
                        </div>
                        <div className="card-body text-center">
                            <button className="btn btn-secondary">
                                Start
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
 }