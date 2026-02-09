```jsx


//import { useState } from "react";

export function Form() {

  function handleSubmit(e){
    e.preventDefault();
    
  }


  return (
    <>
      <div className="container mt-4">
        <div className="row">
          <div className="col-3 m-auto">
            <div className='card'>
            <div className = 'card-head'>
            <h3 className = 'bg-success text-white px-2'>Form</h3>
            </div>
            <div className = 'card-body'>
            <form onSubmit = {handleSubmit}>
            <input type = 'email' placeholder = 'Enter Email'/>
             <input type = text placeholder = 'Enter Username'/>
              <input type = password placeholder = 'Enter Password'/>
               <option>
               <select></select>
               <select></select>
               <select></select>
               <select></select>
               <select></select>
               </option>
                <textarea>
                </textarea>
                <div>
                <checkbox>
                <>
                </div>

            
            <input  type = 'submit'/>
            
            </form>  
            </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}






```