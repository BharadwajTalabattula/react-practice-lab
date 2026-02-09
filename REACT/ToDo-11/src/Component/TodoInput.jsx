import { useState } from "react"

export function TodoInput({handleToDo, edit}){


    
    let [input, setInput] = useState('');
    let [qty, setQty] = useState('');



if(edit && input == ''){
    let {TName, TQty} = edit;
    console.log(TName, TQty)
    setInput(TName);
    setQty(TQty)
}
  

    function handleInput(e){

        setInput(e.target.value)
        
    }

    function handleQty(e){
        setQty(e.target.value);
    }

 

    function handleSubmit(e){
        e.preventDefault();

        if(edit){
            let item1 = {...edit, TName : input, TQty : qty}
            handleToDo(item1)

        }else{
        let item2 = {
            id: Math.floor(Math.random()*100), TName : input, TQty : qty
        }
        handleToDo(item2)
    }
    
        setInput('')
        setQty('');
    }





    return(
        <>
        <div className="card w-100 m-auto ">
            <form onSubmit={handleSubmit}>
            <div className="card-head p-3">
                <div className="d-flex  flex-column">
                    <label>Task Name : </label>
                    <input required type = 'text' value = {input} onChange = {(e)=> handleInput(e)}/>

                </div>

                <div className="d-flex mt-2 flex-column">
                    <label>Qty : </label>
                    <input type = 'number' value = {qty} onChange={(e)=>handleQty(e)}/>

                </div>

</div>
<div className="card-body">
    <input type = 'submit'/>

</div>

            </form>
            

        </div>
        </>
    )
}