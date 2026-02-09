import { Child } from "./Child";
import { useState } from "react";


export default function Parent(){

    let [obj, setObj] = useState({
        id: 101, 
        sname: 'Kiran',
        course: ""
    })

    function handleCourse(val){

        setObj((obj)=>{

            return {...obj, course : val }

        })

    }



    return(
        <>
        <div className="container mt-4">
            <div className="row">
                <div className="col-3">
                   <div className="card">
                   <div className="card-header bg-primary text-center text-white">
                        <h1>Parent box</h1>
                        <span>{obj.course}</span>

                        
                    </div>
                    <div className="card-body bg-success text-center text-white">
                        <Child tname = {obj.sname} course = {handleCourse} />
                    </div>

                   </div>
                </div>

            </div>

        </div>
        
        
        </>
    )
}