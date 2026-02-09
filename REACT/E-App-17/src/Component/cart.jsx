import { Link } from "react-router";

export function Cart({data, handleDec, handleInc}){

    return(
        <>
        <div className="container mt-5 ">
        <table className="table  text-center">
          <thead className="table-success">
            <tr>
              <th>Id</th>
              <th>title</th>
              <th>Description</th>
              <th className="col-2">Image</th>
              <th className="col-1">Price</th>

              <th className="col-2">Qty</th>
            </tr>
          </thead>
          <tbody>
            {
              data.map((prod) => {
                let { id, title, description, image, price, qty } = prod;
                return (
                  <tr key={id}>
                    <td>{id}</td>
                    <td>{title}</td>
                    <td>
                      {" "}
                      <Link
                        to={`/products/${id}`}
                        className="text-body-emphasis Light underline"
                      >
                        {description}
                      </Link>
                    </td>
                    <td>
                      <img src={image} alt={title} height={150} width={150} />
                    </td>
                    <td>₹ {price * qty}</td>

                    <td>
                    <button className="btn btn-light me-2" onClick={()=>handleDec(id)}>-</button>
                    {qty}
                    <button className="btn btn-light ms-2" onClick={()=>handleInc(id)}>+</button>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
        </>
    )
}