
import { useState } from "react";

export function Moviescard() {

   let [cardId, setCardId] = useState('');
   let [isVisible, setIsVisible] = useState(false);

   
  let movies = [
    {id: 1, mname: "LEO", mdate: 2023, mhero: "Vijay", mposter: "https://sund-images.sunnxt.com/175175/1000x1500_LEOOfficialTrailer_175175_6eab3e24-d210-48fe-9a5b-781dd1774a0b.jpg" },

    {id: 2, mname: "RRR", mdate: 2023, mhero: "Ram & NTR", mposter: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkYHNfIY9e4pu5jIbnKNbZSzJqhdYqhGIZoQ&s" },

    {id: 3, mname: "Pushpa", mdate: 2023, mhero: "Allu Arjun", mposter: "https://assets-in.bmscdn.com/iedb/movies/images/mobile/thumbnail/xlarge/pushpa--the-rise-et00129541-08-12-2021-01-22-02.jpg" },

    {id: 4, mname: "Sprit", mdate: 2026, mhero: "Prabhas", mposter: "https://i.pinimg.com/736x/24/1a/b1/241ab1c9b5175be312d2752cd6944ced.jpg" },
  ];

  function handleCard(id){
    setIsVisible(true);
    setCardId(id)
  }

  function handleClose(){
    setIsVisible(false);
  }

  return (
    <>
    <div className="row">
        <div className="col-6">
<div className="container w-100 m-4 text-center ">
        {movies.map((movie) => {
            let {id, mname, mdate, mhero,  mposter }  = movie;
          return (<div  key = {id} className="card w-100">
            <div className="row">
               <div className="col-4">
                   <img className="w-100" src={mposter} alt='' height={200} />
   
               </div>
               <div className="col-4">
                   <h1>{mname}</h1>
                   <h3>{mdate}</h3>
                   <h3>{mhero}</h3>
               
               </div>
               <div className="col-4 align-center justify-content-evenly"> 
                  
                   <button className="btn btn-primary"  onClick = {()=>handleCard(id)} >View</button>
   
               </div>
            </div>
             </div>)
        })}
      </div>
</div>
<div className="col-6">

{ isVisible &&
  movies.map((movie)=>{

    let {id, mname, mdate, mhero,  mposter} = movie;

    if(movie.id === cardId){
    return (
      <div key={id} className="container w-100 m-4">
          <div className="row">
        
              <div className=" card w-100 h-50">
                <div className="float-right">
                <i onClick = {handleClose} className="fa-solid fa-x"></i>
                </div>
                <div className="card-header">
                  <img src={mposter} className="w-100" />
                </div>
                <div className="card-body">
                  {mname}
                  {mdate}
                  {mhero}
                </div>
              </div>
          </div>
        </div>
    )}
  })
}


</div>
</div>
      
    </>
  );
}
