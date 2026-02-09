
import '../node_modules/bootstrap/dist/css/bootstrap.css';
import { Card } from './components/card';
import { Navbar } from './components/navbar';

const movies = [
  {
    id: 1,
    title: "Interstellar",
    year: 2014,
    rating: 8.6,
    poster: "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg"
  },
  {
    id: 2,
    title: "Inception",
    year: 2010,
    rating: 8.8,
    poster: "https://image.tmdb.org/t/p/w500/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg"
  },
  {
    id: 3,
    title: "The Dark Knight",
    year: 2008,
    rating: 9.0,
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg"
  },
  {
    id: 4,
    title: "Avengers: Endgame",
    year: 2019,
    rating: 8.4,
    poster: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg"
  }

]

function App(){
  return (
    <>
     <Navbar/>
    <div className='container'>
      <div className='row gx-3'>
       
        {movies.map((ele) => (
        <Card className='col' Obj={ele} />
      ))}
      </div>
    </div>
    </>
  )
}

export default App



