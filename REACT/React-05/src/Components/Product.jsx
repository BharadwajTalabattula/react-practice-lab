
import { useState } from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";

let data = [

    {
      id: 101,
    
      imgUrl: 'https://sukhis.com/app/uploads/2020/01/Dosa.jpg',
       name: 'Dosa',
      price: 99,
      qty: 0,
      stock: 12,
      total: 99
    },
    {
      id: 102,
      imgUrl: 'https://content.jdmagicbox.com/v2/comp/mumbai/h4/022pxx22.xx22.240323120112.a1h4/catalogue/idli-dosa-fusion-mumbai-south-indian-restaurants-gyrfd82jjp.jpg',
        name: 'Idli',
      price: 50,
      qty: 0,
      stock :7,
      total: 50
    },
    {
      id: 103,
      imgUrl: 'https://bonmasala.com/wp-content/uploads/2022/12/medu-vada-recipe.webp',
        name: 'Vada',
      price: 75,
      qty: 0,
      stock:0,
      total: 75
    }
    ]
    
    export function Product() {
    
      let [items, setItems] = useState(data);
      let [isLogin, setIsLogin] = useState(false);
    
    
    function handleInc(id){
        console.log(id);
        setItems((products)=>{

            let filterArr = [];
            products.map((product)=>{

                if(product.id === id){
                    filterArr.push({...product, qty : product.qty+1, stock : product.stock -1})
                    
                }
                else{
                    filterArr.push(product) 
                }

            })

            return [...filterArr]
        });
    }

    function handleDec(id){
        setItems((products)=>{

            let filterArr = [];
            products.map((product)=>{

                if(product.id === id){
                    filterArr.push({...product, qty: product.qty > 0 ? product.qty - 1 : 0,  stock : product.stock + 1})
                }
                else{
                    filterArr.push(product) 
                }

            })

            return [...filterArr]
        });
    }

    function grandTotal(){

      let total = 0;

      for(let item of items){
        total += (item.qty) * (item.price);
      }
      return total;

    }

    function handleLogin(){
      isLogin? setIsLogin(false) : setIsLogin(true) ;
    }

    
      return (
        <>
        <nav className='navbar bg-success px-4'>
<h2 className='navbar-brand text-white'>
<i className="fa-regular fa-snowflake"></i>
    <span className='px-2'>React List Rendering</span></h2>

    {isLogin ? <button className="btn btn-light" onClick = {handleLogin}>Login out</button> : <button className="btn btn-light"  onClick ={handleLogin}>Login</button> }
</nav>

 <div className="container mt-4">
            <div className="row">
              <div className="col m-auto">
                {isLogin? <h1>Welcome User</h1> : <h1>Welcome Guest...</h1>}
                
              </div>
            </div>
          </div>

          {
            isLogin &&

            <>
            <div className="container mt-4">
            <div className="row">
              <div className="col m-auto">
                <h1>Product List</h1>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Amet rem
                  maiores, cupiditate ab omnis harum eligendi beatae fugit non
                  similique perferendis tenetur dolorem at, molestias officiis
                  explicabo. Magnam adipisci blanditiis nam rem iure deleniti. Autem
                  cum dolores odio vel nihil.
                </p>
                <button className="btn btn-success">Check out</button>
              </div>
            </div>
          </div>
    
          <div className="container mt-4">
            <div className="row">
              <div className="col m-auto">
                <table className="table mt-3">
                  <thead className="text-center" >
                    <tr>
                      <th>ID</th>
                      <th>Img</th>
                      <th>Name</th>
                      <th>Price</th>
                      <th>status</th>
                      <th>Qty</th>
                      <th>Total Price</th>
                    </tr>
                  </thead>
                  <tbody className="text-center">
    
                  {items.map((item)=>{
    
    let {id, imgUrl, name, stock, price, qty, total} = item;

    return <tr key = {id}>
      <td>{id}</td>
      <td>
        <img src={imgUrl} alt ={name} height = {30} width={30}/>
      </td>
      <td>{name}</td>
      <td>{price}.00</td>

      <td>
      {stock > 7 ? <h6 className="text-success">Available</h6> : (stock == 0? <h6 className="text-danger"> Out of stock</h6> : <h6 className="text-warning"> About to empty</h6>  )}
      </td>
      <td>
      <i className="fa-solid fa-circle-minus" onClick={()=>{handleDec(id)}}></i>
        <span className="px-1"> {qty} </span>
        <i className="fa-solid fa-circle-plus" onClick={()=>{handleInc(id)}}></i>
        </td>
      <td>{total* qty}.00</td>
    </tr>


  })}
  <tr>
  <td colSpan = {5} ></td>
  <td>Grand total</td>
  <td className="text-success"><strong>₹ {grandTotal()}.00</strong></td>
  
  </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
            </>
          }
          
        </>
      );
    }

