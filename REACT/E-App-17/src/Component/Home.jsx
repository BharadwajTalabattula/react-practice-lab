import { Link } from 'react-router-dom';



export function Home(){
    return(
        <>
        <div className="container mt-5">
        <h2>E-Commerce App</h2>
        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Blanditiis tenetur, excepturi amet corporis dicta atque qui natus rerum nostrum autem fugit, eius quae esse voluptas sunt earum delectus debitis nemo doloribus necessitatibus. Quos quis illo adipisci voluptatem beatae voluptas at cumque culpa quaerat, perspiciatis rem fugiat quibusdam reiciendis! Vel, non eligendi, id mollitia tenetur aliquam eaque doloribus blanditiis incidunt facilis optio nam repellendus libero error repudiandae placeat porro ullam! Nihil nulla perspiciatis quisquam commodi nesciunt vel fugit illum et, praesentium quis, ab autem eligendi debitis vero labore iste excepturi itaque nam pariatur quod reiciendis quae? Cum asperiores provident fuga quas.</p>
        
        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Blanditiis tenetur, excepturi amet corporis dicta atque qui natus rerum nostrum autem fugit, eius quae esse voluptas sunt earum delectus debitis nemo doloribus necessitatibus. Quos quis illo adipisci voluptatem beatae voluptas at cumque culpa quaerat, perspiciatis rem fugiat quibusdam reiciendis! Vel, non eligendi, id mollitia tenetur aliquam eaque doloribus blanditiis incidunt facilis optio nam repellendus libero error repudiandae placeat porro ullam! Nihil nulla perspiciatis quisquam commodi nesciunt vel fugit illum et, praesentium quis, ab autem eligendi debitis vero labore iste excepturi itaque nam pariatur quod reiciendis quae? Cum asperiores provident fuga quas.</p>
        
        <div>
     
            <Link to='/products' className="btn btn-success">View Products</Link>
        </div>
        </div>

        </>
    )
}