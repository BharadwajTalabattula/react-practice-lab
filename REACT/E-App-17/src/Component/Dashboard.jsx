import { Outlet , Link} from "react-router";

export function Dashboard(){
    return(
        <>
        <div className="container mt-5">
            <div className="row">
                <h1>Dashboard</h1>
                
                <p> Reiciendis facere perferendis laboriosam eligendi ipsa? Dolorem ipsa omnis dolores sapiente obcaecati autem, veritatis, optio quasi voluptatem non aliquam quia harum quaerat placeat in minima error molestiae, cumque recusandae! Perspiciatis, unde consectetur? Ipsam saepe natus laboriosam voluptatem illum perspiciatis. Beatae, ipsum. Nisi cupiditate nihil esse suscipit assumenda tempore sunt distinctio, nesciunt sed praesentium impedit laboriosam error. Praesentium sequi ipsam minus, illo, numquam magnam id ullam neque aliquid possimus pariatur, reiciendis corrupti!</p>
                
                <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Similique possimus repellendus dolore laborum, eligendi dignissimos reiciendis dolorem ullam amet aliquid esse iure cupiditate quidem culpa consectetur inventore voluptate nulla quia aspernatur illum veniam deleniti optio. Eligendi molestiae quod officiis ipsa!</p>
            
                <div className="mt-3">
                    <Link to='settings'className="btn btn-secondary me-5">Settings</Link>
                    <Link to='profile' className="btn btn-secondary">Profile </Link>
                </div>
            </div>
            <Outlet/>
        </div>
        </>
    )
}