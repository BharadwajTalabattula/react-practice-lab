import { useState } from "react";


export function Child({data, output}){

    let [input, setInput] =  useState("");


   function handleInput(e){


    console.log(input);
    setInput(()=>{
        return e.target.value
    })

    hadleOutput();

   }

function hadleOutput(){
    output(input)
}

    return(
        <>
        <h1 >Child</h1>
        <input onChange={(e)=>handleInput(e)}/>
        <h3>{data}</h3>




      
        </>
    )
}