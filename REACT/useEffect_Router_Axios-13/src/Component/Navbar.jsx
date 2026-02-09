import { Link } from 'react-router-dom';

export function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-success"  >
  <div className="container-fluid mx-3">
    <a className="navbar-brand text-white" href="#">Navbar</a>
    
    <div className="collapse navbar-collapse" >
      <div className="navbar-nav">
       <Link to ="/" className="nav-link active text-white" > Home </Link>
       <Link to ="/products" className="nav-link active text-white" > Products </Link>
       <Link to ="/cart" className="nav-link active text-white" > Cart </Link>
       <Link to ="/" className="nav-link active text-white" > Contact </Link>
      </div>
      
    </div>
    <div className='text-white '>
      <h6>  🛒 Cart</h6>
    </div>
  </div>
</nav>
    </>
  );
}
