import "../node_modules/bootstrap/dist/css/bootstrap.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { Navbar } from "./Component/Navbar";
import { Home } from "./Component/Home";
import { Products } from "./Component/Products";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Cart } from "./Component/Cart";
import { useState } from "react";
import { View } from "./Component/Productview";
import { Dashboard } from "./Component/Dashboard";
import { Profile } from "./Component/Profile";
import { Settings } from "./Component/Settings";

// back navigation
// single page application
// custom hook
// Reconsolation



function App() {

  let [cartData, setCartData] = useState([]);

  function handleCart(data) {
    setCartData((prev) => {
      let exists = prev.find((item) => item.id == data.id);
      if (exists) {
        return prev.map((item) =>
          item.id === data.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...data, qty: 1 }];
    });
  }

  function handleInc(id) {
    setCartData((prev) => {
      return prev.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      );
    });
  }

  function handleDec(id) {
    setCartData((prev) => {
      return prev.map((item) =>
        item.id === id
          ? { ...item, qty: item.qty > 1 ? item.qty - 1 : 1 }
          : item
      );
    });
  }

  function handleRemove(id) {
    setCartData((prev) => {
      return prev.filter((item) => item.id !== id);
    });
  }

  return (
    <>
      <BrowserRouter>
        <Navbar numberofitems={cartData.length} />
  
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/products"
            element={<Products handleCart={handleCart} />}
          />
           <Route path="/products/:id" element={<View/>} />
           <Route path="/dashboard" element={<Dashboard/>}>
           <Route path="profile" element={<Profile/>} />
           <Route path="settings" element={<Settings/>} />
           </Route>
          <Route
            path="/cart"
            element={
              <Cart
                cartData={cartData}
                handleInc={handleInc}
                handleDec={handleDec}
                handleRemove={handleRemove}
              />
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
