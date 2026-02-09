import "../node_modules/bootstrap/dist/css/bootstrap.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Todo from "./Component/Todo";
import { Navbar } from "./Component/Navbar";



function App() {

  return (
    <>
    <Navbar/>
      <Todo/>
    </>
  );
}

export default App;
