//import { Button } from "./Button";
//' <Button id = {id} onClick = {()=>handleData('Hello')}>View</Button>'
export function Subcard({mdata}) {

    let {id, mname, mdate, mhero, mposter} = mdata;

    function handleData(){
        console.log(mdata)
    }

  return (
    <>
     
         <div  key = {id} className="card w-100">
         <div className="row">
            <div className="col-4">
                <img className="w-100" src={mposter} alt='' height={200} />

            </div>
            <div className="col-4">
                <h1>{mname}</h1>
                <h3>{mdate}</h3>
                <h3>{mhero}</h3>
            
            </div>
            <div className="col-4 align-center justify-content-evenly"> 
               
                <button onClick = {()=>handleData(id)}>View</button>

            </div>
         </div>
          </div>
       
    </>
  );
}
