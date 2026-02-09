import {Link} from 'react-router-dom';
import { CountReducer } from './Counter';

export function Home(){
    return(
        <>
        <div className="container mt-5">
            <h3>E-Commerce Application</h3>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Est, quidem nobis quo reiciendis ab quam minima odit! Harum nam minus ab est, maxime doloribus nihil! Repudiandae aut rem, quibusdam vel magni accusantium obcaecati quae necessitatibus magnam, autem architecto consequuntur dolor id, quidem et minus reiciendis qui! Fugiat ea fugit, eligendi quidem error molestias natus libero aut impedit quas ab? Incidunt vitae perferendis unde eveniet impedit sequi excepturi doloremque sunt cum laborum praesentium repudiandae vero aspernatur minima perspiciatis dignissimos tempora, nihil, quasi facilis ipsum. Cupiditate nisi fugit iste minima a officiis sint, eius eligendi quam, maiores accusantium ratione recusandae deleniti adipisci.</p>
           
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Est, quidem nobis quo reiciendis ab quam minima odit! Harum nam minus ab est, maxime doloribus nihil! Repudiandae aut rem, quibusdam vel magni accusantium obcaecati quae necessitatibus magnam, autem architecto consequuntur dolor id, quidem et minus reiciendis qui! Fugiat ea fugit, eligendi quidem error molestias natus libero aut impedit quas ab? Incidunt vitae perferendis unde eveniet impedit sequi excepturi doloremque sunt cum laborum praesentium repudiandae vero aspernatur minima perspiciatis dignissimos tempora, nihil, quasi facilis ipsum. Cupiditate nisi fugit iste minima a officiis sint, eius eligendi quam, maiores accusantium ratione recusandae deleniti adipisci.</p>
          
            <div>
                <Link to= "/products" className='btn btn-success'>View Prodcuts</Link>
            </div>
            
        </div>
        <CountReducer/>
        </>
    )
}