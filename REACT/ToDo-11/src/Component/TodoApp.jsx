import { useState } from "react";
import { TodoCard } from "./TodoCard";
import { TodoInput } from "./TodoInput";


export function TodoApp(){


  let [arr, setArr] = useState([]);
  let [edit, setEdit] = useState(null);


function handleToDo(item){

    if(edit){
        setArr( arr.map((ele)=> ele.id == edit.id ? {...ele, TName :(item.TName), TQty : item.TQty } : ele))
        setEdit(null);
    } else {
    setArr((arr)=>{
        return [...arr, item];
      })
    }
 
}

function handleDelete(id){
    setArr((arr)=>
        arr.filter((ele)=>{
         return   ele.id != id
        })
      )
}


function handleEdit(id){
     setEdit( arr.find((ele)=> ele.id == id))

}



    return(
        <>
        <div className="container mt-4">
            <h1>Todo App</h1>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Culpa, animi repellat, veritatis sed aut nam quod iure magni reiciendis sequi nemo dolorum praesentium accusantium reprehenderit, dignissimos nihil corrupti optio! Temporibus eveniet cumque molestias ullam, deserunt impedit minima delectus tempora doloribus.</p>
            <div>
                <button className = 'btn btn-success'>Add task</button>
            </div>
        </div>
        <div className="container mt-5">
            <div className="row">
                <div className="col-4 mt-3">
                    <TodoInput handleToDo = {handleToDo}  edit = {edit}/>
                </div>
                <div className="col-8 d-flex flex-wrap gap-2">
                    <TodoCard items = {arr}  handleDelete= {handleDelete} handleEdit = {handleEdit}/>
                </div>
            </div>

        </div>
        </>
    )
}