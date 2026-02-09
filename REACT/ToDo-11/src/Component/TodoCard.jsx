
export function TodoCard({items, handleDelete, handleEdit}) {



  return (
    <>
      {items.map((item, i) => {
        let {id, TName, TQty } = item;

     
        return (
          <div key = {id}  className="card mt-2 m-auto bg-success">
          
           <div className="card-head bg-warning">
            <div className="row">
           <div className="col-9">   <h2 className="p-3 d-flex flex-row">Task: {i}  </h2></div>
           <div className="col-1 text-center d-flex align-items-center" onClick = {()=>handleEdit(id)}><i className="fa-solid fa-pen-to-square"></i></div>
             <div className="col-2 text-center d-flex align-items-center " onClick={()=>handleDelete(id)}> <i className="fa-solid fa-x"></i></div>
           </div>
           </div>
            <div className="card-body text-center text-white" width = {300}>
              
              <h3>Task Name : {TName}</h3>
              <h3>Qty : {TQty}</h3>
            </div>
          </div>
        )
    
      })}
    </>
  );
}
