import { useState } from "react";
// import reactLogo from './assets/react.svg'
// import viteLogo from "/vite.svg";

import NavBar from "./Componants/NavBar";
import HeroBanner from "./Componants/HeroBanner";

function App() {
  const String = "12345562m Mangesh";
  return (
    <>
      <h1>Hello Guys</h1>

      <NavBar />

      <HeroBanner />
    </>
  );
}

export default App;
