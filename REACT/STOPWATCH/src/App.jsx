import "../node_modules/bootstrap/dist/css/bootstrap.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { Navbar } from "./Component/Navbar";
import { Component } from "react";

import CleanUp from "./Component/CleanUp";

// immer library

export class App extends Component {
  render() {
    return (
      <>
        <Navbar />

        <CleanUp/>
       
      </>
    );
  }
}
