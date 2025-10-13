import { useState } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
// import Cards from "./Components/Cards";
// import './App.css'

import React from "react";

import Cards from "./Components/Cards";

function App() {
  // const [count, setCount] = useState(0);

  let details = {
    Name: "Mangeh Wagh",
    Address: "Jalgaon",
    Education: "MSc Computer",
    Contact: "9834303107",
  };

  return (
    <>
      {/* <Cards />
      
      */}

      {/* <h1 className=""> Hello I am Working </h1> */}

      <Cards channel="Mangesh Wagh"  />
      {/* <Cards />
      <Cards /> */}
    </>
  );
}

export default App;
