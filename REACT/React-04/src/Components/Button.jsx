export default function Button ({clickFn, children}){

    console.log(clickFn) // its value is incQty & decQty
    console.log(children) // -, + symbols
 
     return(
         <>
         <button className="btn btn-primary" onClick = {clickFn}>{children}</button> 
         </>
     )
 
 }
 