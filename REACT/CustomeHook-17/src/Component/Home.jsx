import { UseFetch } from "./UseFetch";


export function Home(){

let [data] = UseFetch('https://fakestoreapi.com/products');


    return(
        <>
        {data && <div className="container mt-5 ">
        <table className="table  text-center">
          <thead className="table-success">
            <tr>
              <th>Id</th>
              <th>title</th>
              <th>Description</th>
              <th className="col-2">Image</th>
              <th className="col-1">Price</th>

              <th className="col-2"></th>
            </tr>
          </thead>
          <tbody>
            {
              data.map((prod) => {
                let { id, title, description, image, price } = prod;
                return (
                  <tr key={id}>
                    <td>{id}</td>
                    <td>{title}</td>
                    <td>
                    
                        {description}
                     
                    </td>
                    <td>
                      <img src={image} alt={title} height={150} width={150} />
                    </td>
                    <td>₹ {price}</td>

                    <td>
                      <button className="btn btn-success" >Add to Cart</button>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
      }
        </>
    )
}