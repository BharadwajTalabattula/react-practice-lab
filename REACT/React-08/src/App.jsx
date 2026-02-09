import "../node_modules/bootstrap/dist/css/bootstrap.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Parent from "./Component/Parent";

//import { Employee } from './Components/Employee';
//import Counter from './Components/Counter';
//import { Product } from './Components/Product';
//import Product from './Components/Product';

function App() {
  return (
    <>
      <nav className="navbar bg-success px-2">
        <h2 className="navbar-brand text-white">
          <i className="fa-regular fa-snowflake"></i>
          <span className="px-2">React List Rendering</span>
        </h2>
      </nav>

      <Parent/>
    </>
  );
}

export default App;
