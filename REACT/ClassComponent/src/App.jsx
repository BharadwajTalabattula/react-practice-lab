import "../node_modules/bootstrap/dist/css/bootstrap.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

import Navbar from "./Component/Navbar";
import { Student } from "./Component/Student";
import { Employee } from "./Component/Employee";
import { School } from "./Component/School";
import { Counter } from "./Component/Counter";


// immer library

function App() {
  return (
    <>
    <Navbar/>
    <Student name= 'Bhanu' age ={21}/>
    <Employee/>
    <School/>
    <Counter/>
    </>
  );
}

export default App;
