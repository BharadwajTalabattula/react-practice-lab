import { useState, useEffect } from "react";
import Axios from "axios";
import { Shimmer } from "./Shimmer";
import { Link } from "react-router";

export function Products({handleCart}) {
  let [data, setData] = useState([]);
  let [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    (async function () {
      try {
        setIsLoading(true);
        let res = await Axios.get("https://fakestoreapi.com/products");
        setData(res.data);
      } catch (e) {
        console.log(e.massage);
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);


  function handleData(data){
    handleCart(data)
  }

  if (isLoading) {
    return <Shimmer />;
  }

  return (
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

              <th className="col-2"></th>
            </tr>
          </thead>
          <tbody>
            {!isLoading &&
              data.map((prod) => {
                let { id, title, description, image, price } = prod;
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
                    <td>₹ {price}</td>

                    <td>
                      <button className="btn btn-success" onClick={()=>handleData(prod)}>Add to Cart</button>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </>
  );
}
