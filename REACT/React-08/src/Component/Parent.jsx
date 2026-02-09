import { Child } from "./Child";
import { useState } from "react";


export default function Parent(){

   let [input, setInput] =  useState("");
   let [output, setOutPut] = useState("");


   function handleInput(e){
    setInput(()=>{
      return e.target.value
    })
   }

   function fetchData(val){
    setOutPut(()=>{
        return val
    })
    console.log(val);
   }

   



    return(
        <>
        <div className="container mt-4">
            <div className="row">
                <div className="col-3">
                   <div className="card">
                   <div className="card-header bg-primary text-center text-white">
                        <h1>Parent box</h1>
                        <input onChange={(e)=>handleInput(e)}/>
                        <h3>{output}</h3>
                        
                    </div>
                    <div className="card-body bg-success text-center text-white">
                        <Child data = {input} output = {fetchData}/>
                    </div>

                   </div>
                </div>

            </div>

        </div>
        
        
        </>
    )
}