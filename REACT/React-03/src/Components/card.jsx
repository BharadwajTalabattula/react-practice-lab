import Button from "./Button";

export function Card ({Obj}){

let { title , poster, year, rating} = Obj;

    return(
        <>
        <div className="card w-25" style={{height: '600px'}}>
            <div className="card-body">
                <img src= {poster} alt= 'title' className="w-100" style={{height: '250px'}}/>
                <h1>Title: {title}</h1>
                <p>year: {year}</p>
                <h3>ratings {rating}</h3>
            </div>
            <Button/>
        </div>
        
        
        </>
    )
}