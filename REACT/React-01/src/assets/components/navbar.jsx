import bike from './image.png'

export function Navbar ()
{
    return(
        <>
  <nav class="navbar bg-success">
  <div class="container">
   <h4>React Image Handling</h4>
  </div>
</nav>
<div className="container-fluid">
    <div className="col-3">
    <div className="card">
    <div className="card-body">
        <img src="https://cdn.bikedekho.com/processedimages/yamaha/r15-v4/source/r15-v468bbb605ad77f.jpg" width="200px"/>
    </div>
</div>
    </div>

    

</div>
<div className="col-3">
    <div className="card">
    <div className="card-body">
        <img src={bike} width="200px"/>
    </div>
</div>
    </div>

        </>
    )
}