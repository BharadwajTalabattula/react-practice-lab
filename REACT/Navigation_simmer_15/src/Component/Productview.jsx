import { useEffect, useState } from "react";
import { useParams } from "react-router";
import Axios from "axios";
import { Shimmer } from "./Shimmer";

export function View() {
  let [prod, setProd] = useState("");
  let [isLoading, setIsLoading] = useState(false);
  const { id } = useParams();

  console.log(id);

  useEffect(() => {
    (async function () {
      try {
        setIsLoading(true);
        let res = await Axios.get(`https://fakestoreapi.com/products/${id}`);
        console.log(res);
        setProd(res.data);
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    })();
  }, [id]);

  if (isLoading) {
    return <Shimmer/>
  }
  console.log(prod);

  let { rating, image, description, price, title } = prod;

  return (
    <>
      <div key = {id} className="container mt-5">
        <div className="row">
          <div className="card w-100">
            <div className="card-header p-0 ">
              <div className="row">
                <div className="col-6">
                  <img src={image} className="card-image w-100" />
                </div>
                <div className="col-6 d-flex flex-column justify-content-evenly border bg-light p-5">
                  <h1>{title}</h1>
                  <p>{description}</p>
                  <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Iusto beatae molestias inventore quaerat? Rerum eum blanditiis adipisci, optio aut, explicabo quas consectetur in veritatis ullam quis cupiditate ad maiores porro soluta sint? A pariatur quidem eveniet possimus! Quaerat, dolores ratione?</p>
                  <div>{rating?.rate} ⭐️</div>
                  <div>
                    <span>price</span>
                    <h2>₹ {price}</h2>
                  </div>
                </div>
              </div>
            </div>
            <div className="card-body">
              <div className="row ">
                <div className="col-6 text-center">
                  {" "}
                  <button className="btn btn-warning w-100">Buy Now</button>
                </div>
                <div className="col-6 text-center">
                  <button className="btn btn-warning w-100">Add to Cart</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
