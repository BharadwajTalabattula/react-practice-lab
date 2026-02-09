


```jsx

import { useState } from "react";

export default function Product() {
  let [product, setProduct] = useState({
    pname: "Biryani",
    imgUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQACh1yWbIwNiWJOZ-8lkt9oGkf5cdMK4DV8Q&s",
    price: 299,
    rating: 4.9,
    qty: 0,
  });

  let { pname, imgUrl, price, rating, qty } = product;

  function incQty() {
    setProduct((obj) => {
      return { ...obj, qty: qty + 1 };
    });
  }

  function decQty() {
    setProduct((obj) => {
      return { ...obj, qty: qty > 1? qty - 1 : 1 };
    });
  }

  return (
    <>
      <div className="container-fluid w-100 m-auto">
        <div className="row mt-3">
          <div className="col-3 m-auto">
            <div className="card">
                <img  class="card-img-top" src={imgUrl} alt="" />
              <div className="card-body text-center">
                <h2 class="card-title">{pname}</h2>
                <h3>₹{price}</h3>
                <h3>⭐️{rating}</h3>
              </div>
              <div className="d-flex m-auto">
                <button className="btn btn-primary" onClick={decQty}>
                  -
                </button>
                <h2 className="p-1">
                  {" "}
                  <span>{qty}</span>
                </h2>
                <button className="btn btn-primary" onClick={incQty}>
                  +
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}


```