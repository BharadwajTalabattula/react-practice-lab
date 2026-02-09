import { useEffect, useState } from 'react';

export default function CleanUp(){

let [count, setCount] = useState(0);

useEffect(()=>{

  let id =  setInterval(()=>{
        setCount((prev)=>
            prev + 1
        )
    }, 100)
console.log(id)

return ()=>{
     return clearInterval(id)
}


},[])






    return(
        <>
       <div className="container mt-5">
     
       <h3>Count : {count}</h3>
       </div>
        </>
    )
}