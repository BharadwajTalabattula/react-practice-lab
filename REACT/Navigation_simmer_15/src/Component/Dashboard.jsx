import {Link,  Outlet} from 'react-router-dom';

export function Dashboard(){
    return(
        <>
        <div className="container mt-5">
            <h1>Dashboard</h1>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Magni adipisci voluptatem est modi numquam officia sunt aut blanditiis in temporibus vel laborum ducimus quam, explicabo excepturi aliquid ipsum veritatis, aspernatur corrupti fugit inventore perferendis eum. Voluptate eveniet magnam accusamus! Voluptatem quidem unde corporis iste blanditiis dolorem fugiat ratione, a vitae doloribus totam perferendis porro illum maxime? Assumenda dolorum ex, hic nulla atque id deserunt, numquam quam cum labore natus iure ducimus eos magnam rerum omnis modi vel nisi vero dignissimos minima accusantium ipsum iste? Eum similique facere distinctio laboriosam id. Quasi quibusdam a eaque odio earum voluptate facere officia vel?</p>
            <nav>
                <Link to="/dashboard/Profile" className="btn btn-secondary"> Profile</Link>
                <Link to="/dashboard/settings" className="btn btn-secondary mx-2"> Settings</Link>
                
            </nav>
           
        </div>
        <Outlet/>
        </>
    )
}