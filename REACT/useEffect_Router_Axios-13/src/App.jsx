import "../node_modules/bootstrap/dist/css/bootstrap.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import 'react-loading-skeleton/dist/skeleton.css'
import { Navbar } from "./Component/Navbar";
import { Home} from "./Component/Home";
import { Products } from "./Component/Products";
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import { Cart } from "./Component/Cart";
import {useState} from 'react';



function App() {

 let [cartData, setCartData]= useState([]);

  function handleCart(data){
    setCartData((Prev)=>{
return [...Prev, data]
    })
  }

  return (
    <>
    
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path ="/" element = {<Home/>}/>
      <Route path = "/products" element = { <Products handleCart={handleCart}/>} />
      <Route path = "/cart" element = { <Cart cartData = {cartData}/>} />
    </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;
