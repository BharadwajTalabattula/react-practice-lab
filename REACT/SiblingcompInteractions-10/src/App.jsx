import "../node_modules/bootstrap/dist/css/bootstrap.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { Navbar } from "./Component/Navbar";
import { HeroApp } from "./Component/HeroApp";


function App() {

  return (
    <>
      <Navbar  />
     
      <HeroApp/>

     
    </>
  );
}

export default App;
