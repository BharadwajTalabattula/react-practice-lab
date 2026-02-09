import {useState} from 'react';

export function Cart({cartData}){

    let [qty, setQty] = useState(1);
    let [array, setArray] = useState(cartData);

    function handleInc(id){
    let arr =   array.map((item)=>
        item.id == id ? {...item, qty : qty + 1 } : item )

    console.log(arr);
    
   
    }

    function handleDec(id){
       
    }

    return(
        <>
        <div className="container mt-5">
          <table className="table text-center">
            <thead>
              <tr className="table-success">
                <th>Id</th>
                <th>title</th>
                <th>Image</th>
                <th>Category</th>
                <th>Price</th>
                <th>Qty</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {
              array.map((prod) => {
                let { id, title, price, category, image } = prod;

                return (
                  <tr>
                    <td>{id}</td>
                    <td>{title}</td>
                    
                    <td>
                      <img src={image} height={100} width={100} />
                    </td>
                    <td>{category}</td>
                    <td>₹{price}</td>
                    
                    <td><span onClick = {()=>handleDec(id)}>⊖</span><span className="mx-1">{qty}</span><span onClick = {()=>handleInc(id)}>⊕</span></td>
                    <td>
                      <button className="btn btn-danger" >Remove</button>
                    </td>
                  </tr>
                )
              })
              
              }
            </tbody>
          </table>
        </div>
        </>
    )
}