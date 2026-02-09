import "../node_modules/bootstrap/dist/css/bootstrap.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

import { Navbar } from "./Component/Navbar";
import { Counter } from "./Component/Counter";



function App() {

  return (
    <>
    <Navbar/>
      <Counter/>
    </>
  );
}

export default App;
