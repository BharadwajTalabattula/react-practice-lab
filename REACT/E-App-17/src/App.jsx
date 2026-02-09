import "../node_modules/bootstrap/dist/css/bootstrap.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { Home } from "./Component/Home";
import { Navbar } from "./Component/Navbar";
import { Products } from "./Component/Products";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Item } from "./Component/Item";
import { Cart } from "./Component/Cart";
import { useState } from "react";
import { Dashboard } from "./Component/Dashboard";
import { Settings } from "./Component/Settings";
import { Profile } from "./Component/Profile";

function App() {
  let [data, setData] = useState([]);

  function handleCart(item) {
    let product = data.find((prod) => {
      if (item.id == prod.id) {
        return prod;
      }
    });

    if (product) {
      setData((prev) => {
        let filtered = prev.filter((obj) => {
          return product.id != obj.id;
        });
        return [{ ...product, qty: product.qty + 1 }, ...filtered];
      });
    } else {
      setData([...data, { ...item, qty: 1 }]);
    }
  }

  function handleInc(id){

    setData((prev)=>{

      return prev.map((obj)=> obj.id == id? {...obj, qty : obj.qty+1} : obj
      )

    })

  }


  function handleDec(id){
    setData((prev)=>{
     return prev.map((obj)=>
        obj.id == id? {...obj, qty : obj.qty > 1? obj.qty-1 : 1} : obj
      )

    })

  }


  console.log(data);

  return (
    <>
      <BrowserRouter>
        <Navbar length = {data.length} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/products"
            element={<Products handleCart={handleCart} />}
          />
          <Route path="/products/:id" element={<Item  handleCart={handleCart}/>} />
          <Route path="/cart" element={<Cart data={data} handleInc={handleInc} handleDec={handleDec} />} />
          <Route path="/dashboard" element={<Dashboard/>} >
          <Route path="settings" element={<Settings/>} />
          <Route path="profile" element={<Profile/>} />

          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
