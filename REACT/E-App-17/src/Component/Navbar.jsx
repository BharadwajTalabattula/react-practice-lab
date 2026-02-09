import { Link } from 'react-router-dom'

export function Navbar({length}){
    return(
        <>
        <nav className="navbar navbar-expand-lg  bg-success">
           <div className="container-fluid">
           <Link to='/' className="navbar-brand text-white">
                E-App
            </Link>

            <div className="collapse navbar-collapse" >
           <div className="navbar-nav">
            <Link to='/' className="nav-link active text-white">Home</Link>
            <Link to='/products' className="nav-link active text-white">Products</Link>
            <Link to='/cart' className="nav-link active text-white"> Cart</Link>
            <Link to='/dashboard' className="nav-link active text-white">Dashboard</Link>
            </div>
            </div>
            <div className='text-white me-4'>
             <span className='bg-light text-dark px-2 rounded w-100'> {length}</span> Items 
            </div>

           </div>

        </nav>
        
        </>
    )
}