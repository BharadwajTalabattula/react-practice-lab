import { useState } from "react";

export function Form() {


    let [data, setData] = useState({
        email:"",
        user: "",
        pwd: "",
        city: "",
        txt: "",
        check: false

    });

  
    function handleData(e){

        setData((data)=>{

            return ({...data,  [e.target.name]: e.target.value})
            
        })

        

    }


    function handleSubmit(e){
      e.preventDefault();
      console.log(data);
      setData({
        email:"",
        user: "",
        pwd: "",
        city: "",
        txt: "",
        check: false

    })
 
    }


   
  
    return (
      <>
     
        <div className="container mt-4">
          <div className="row">
          
            <div className="col-3 m-auto">
              <div className='card'>
              <div className = 'card-head'>
              <h3 className = 'bg-success text-white p-2'>Form</h3>
              </div>
              <div className = 'card-body'>
              <form onSubmit = {handleSubmit}>s
              <input className = 'w-100 my-2'type = 'email' placeholder = 'Enter Email' name = 'email' value = {data.email} onChange={(e)=>{handleData(e)}}/>
               <input className = 'w-100 my-2' type = "text" placeholder = 'Enter Username' name = 'user' value = {data.user}  onChange={(e)=>{handleData(e)}}/>
                <input  className = 'w-100 my-2' type = 'password' placeholder = 'Enter Password' name = 'pwd' value = {data.pwd}  onChange={(e)=>{handleData(e)}}/>
                <div>
                 <textarea  className = 'w-100 my-2' placeholder="Enter description" name = 'txt' value = {data.txt}  onChange={(e)=>{handleData(e)}}/>
              
                 </div>
                
                  <div className="d-flex w-100">
                    <input type = 'checkbox' className="mx-1"  name = 'check' value = {data.check}  onChange={(e)=>{handleData(e)}}/>
                    <label>Terms & conditions</label>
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
  
  
  