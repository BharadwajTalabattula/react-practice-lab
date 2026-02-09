import { Link } from 'react-router-dom';

export function Navbar({numberofitems}) {
  return (
    <>
      <nav className="navbar navbar-expand-lg bg-success"  >
  <div className="container-fluid mx-3">

    <Link to ="/" className="navbar-brand text-white"  > Navbar </Link>
    
    <div className="collapse navbar-collapse" >
      <div className="navbar-nav">
       <Link to ="/" className="nav-link active text-white" > Home </Link>
       <Link to ="/products" className="nav-link active text-white" > Products </Link>
       <Link to ="/cart" className="nav-link active text-white" > Cart </Link>
       <Link to ="/dashboard" className="nav-link active text-white" > Dashboard </Link>
      </div>
      
    </div>
    <div className='text-white '>
      <h6> Cart  <span className='bg-light px-1 text-dark rounded'>{numberofitems}</span></h6>
    </div>
  </div>
</nav>
    </>
  );
}
