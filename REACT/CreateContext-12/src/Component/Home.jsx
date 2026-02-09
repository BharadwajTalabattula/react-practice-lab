import { useContext, useState } from "react"
import ThemeContext from "./Themecontext";

export function Home ({setBackground}){

    const theme = useContext(ThemeContext);

   let {bgcolor, fontcolor} = theme;

   let [color, setColor] =  useState('Light')

   
    function handleTheme(){
        setColor((prev)=>prev == 'Dark'? 'Light' : 'Dark');
        setBackground(color);
    }

    return (
        <>
        <div className="container mt-5">
            <div className="row">
            <div className="col-4 m-auto">
            <div className="card text-center">
            <div className= {`card-header bg-${bgcolor} text-${fontcolor} p-3`}>
                Card Header
            </div>
            <div className ='Card-body p-3'>
                Card Body
              <div>
              <button className="btn btn-dark" onClick = {()=>handleTheme()}>{color}</button>
              </div>
            </div>
            </div>
            </div>

            </div>

        </div>
        </>
    )
}