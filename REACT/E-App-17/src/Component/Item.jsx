import { useEffect, useState } from "react";
import { useParams } from "react-router";
import Axios from "axios";

export function Item({handleCart}) {
  let { id } = useParams();
  console.log(id);

  let [data, setData] = useState([]);
  let [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    (async function () {
      try {
        setIsLoading(true);
        let res = await Axios.get(`https://fakestoreapi.com/products/${id}`);
        console.log(res);
        setData(res.data);
      } catch (e) {
        console.log(e.message);
      } finally {
        setIsLoading(false);
      }
    })();
  }, [id]);


  function handleData(data){
    handleCart(data)
  }

  let { title, image, description, rating, price } = data;
  return (
    <>
      {!isLoading && (
        <div className="container mt-3">
          <div className="row ">
            <div className="col-11 m-auto">
              <div className="card ">
                <div className="card-header">
                  <div className="row">
                    <div className="col-5 p-5 text-center">
                      <img src={image} className="card-img-top" />
                    </div>
                    <div className="col-7  p-5">
                     <div className="h-100">
                     <div className="row">
                          <h2 className="my-2">{title}</h2>
                          <p  className="my-3"> {description}</p>
                          <h4 className="my-2">Ratings : {rating?.rate} ⭐️</h4>

                          <span className="mt-4">Price</span>
                          <h1>
                            
                            {price}<span className="fs-5">.00 ₹</span>
                          </h1>
                      </div>
                      <div className="row mt-4 ">
                        <div className="col-6">
                          <button className="btn btn-warning w-100" onClick={()=>handleData(data)}>
                            Add to Cart
                          </button>
                        </div>
                        <div className="col-6">
                          <button className="btn btn-warning w-100">
                            Buy Now
                          </button>
                        </div>
                      </div>

                     </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
