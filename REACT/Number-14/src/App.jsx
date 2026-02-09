import "../node_modules/bootstrap/dist/css/bootstrap.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import 'react-loading-skeleton/dist/skeleton.css'
import { Navbar } from "./Component/Navbar";
import { Home } from "./Component/Home";
import { Uncontrolled } from "./Component/uncontrolled";




function App() {



  return (
    <>
    <Navbar/>
    <Home/>
    <Uncontrolled/>
 
    </>
  );
}

export default App;
