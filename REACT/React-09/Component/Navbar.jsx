import { useState } from "react";
import { Button } from "./Button";

export function Navbar({flagFun}) {

  let [toggle, setToggle] = useState(false);

  function navClick(){
    flagFun();
    toggle?  setToggle(false) :   setToggle(true)
  }


  return (
    <>
      <nav className="navbar bg-success">
        <div className="navbar-brand">MovieClub</div>

        <button className="btn btn-light" onClick = {navClick}>{toggle? 'Logout' : 'Login'}</button>
      </nav>
    </>
  );
}
