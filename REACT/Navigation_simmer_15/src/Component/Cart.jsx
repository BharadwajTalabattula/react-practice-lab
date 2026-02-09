

export function Cart({cartData, handleDec, handleInc, handleRemove}){



console.log(cartData);
  
   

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
            cartData.map((prod) => {
                let { id, title, price, category, qty, image } = prod;

                return (
                  <tr key = {id}>
                    <td>{id}</td>
                    <td>{title}</td>
                    
                    <td>
                      <img src={image} height={100} width={100} />
                    </td>
                    <td>{category}</td>
                    <td>₹{Math.floor(qty * price)}</td>
                    
                    <td><button className="btn" onClick={()=>handleDec(id)} >⊖</button><span className="mx-1">{qty}</span><button className="btn"  onClick={()=>handleInc(id)}>⊕</button></td>
                    <td>
                      <button className="btn btn-danger" onClick={()=>handleRemove(id)}>Remove</button>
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