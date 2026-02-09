import "../node_modules/bootstrap/dist/css/bootstrap.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { Navbar } from "./Component/Navbar";
import { Home } from "./Component/Home";
import ThemeContext from "./Component/Themecontext";
import { useState } from "react";





function App() {

 let [theme, setTheme] = useState({bgcolor : 'dark', fontcolor : 'light'});


 function setBackground(val){
  if(val == 'Dark'){
    setTheme((Prev)=> {
      return{...Prev, bgcolor : 'dark', fontcolor : 'light' }
    })
  }
    else{
      setTheme((Prev)=> {
        return{...Prev, bgcolor : 'light', fontcolor : 'dark' }
      })
    }
  }



  return (
    <>
    <ThemeContext.Provider value = {theme} >
      <Navbar/>
    <Home setBackground = {setBackground}/>
     </ThemeContext.Provider >
    </>
  );
}

export default App;
