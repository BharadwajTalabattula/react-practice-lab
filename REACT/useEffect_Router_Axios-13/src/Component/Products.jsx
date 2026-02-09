import { useEffect, useState } from "react";
import Axios from 'axios';


export function Products({handleCart}) {
  let [data, setData] = useState([]);
  let [isLoading, setIsLoading] = useState(false);

  useEffect(()=>{
   (async function (){
    try{
        setIsLoading(true)
        let res = await Axios.get('https://fakestoreapi.com/products');
        
        setData(res.data);
           }
           catch(e){
        console.log(e)
           }
           finally{
            setIsLoading(false);
           }
   })();
  }, [])


  function handleData(obj){
    handleCart(obj)
  }

 

  if (isLoading) {
   return <h1>Loading..</h1>;
  }

  console.log(data);

  return (
    <>
      {!isLoading && (
        <div className="container mt-5">
          <table className="table text-center">
            <thead>
              <tr className="table-success">
                <th>Id</th>
                <th>title</th>
                <th>description</th>
                <th>Image</th>
                <th>Price</th>
                <th>view</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {
              data.map((prod) => {
                let { id, title, description, price, category, image } = prod;

                return (
                  <tr>
                    <td>{id}</td>
                    <td>{title}</td>
                    <td>{description}</td>
                    <td>
                      <img src={image} height={100} width={100} />
                    </td>
                    <td>₹{price}</td>
                    <td>{category}</td>
                    <td>
                      <button className="btn btn-success" onClick={()=>handleData(prod)}>Add to Cart</button>
                    </td>
                  </tr>
                )
              })
              
              }
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
