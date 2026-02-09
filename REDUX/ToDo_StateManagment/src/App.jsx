import "../node_modules/bootstrap/dist/css/bootstrap.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

import { Navbar } from "./Component/Navbar";
import { Todo } from "./Component/Todo";

function App() {
  return (
    <>
      <Navbar />
      <Todo />
    </>
  );
}

export default App;
