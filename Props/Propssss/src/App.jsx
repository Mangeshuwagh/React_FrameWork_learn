import { useState } from "react";
import Card from "./componets/Card";

import myImage from "./assets/Images.jpg";
import Addition from "./componets/Addition";
// import myimage from "./assets/Images.jpg"
// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
// import "./App.css";

function App() {
  // const [count, setCount] = useState(0);

  return (
    <>
      <div className="container flex  items-center h-[100vh] justify-around">
        <Card
          image={myImage}
          title="Devloper"
          description="pp mm m mdsdjiaio sjkxnasxjas asdxjnasjxk k wudcbsjc bbwuf whbw "
          buttonText="view"
        />

        <Card
          image={myImage}
          title="Devloper"
          description="pp mm m mdsdjiaio sjkxnasxjas asdxjnasjxk k wudcbsjc bbwuf whbw "
          buttonText="view"
        />


        <Addition  First_number={50} Second_number={5}/>
      </div>
    </>
  );
}

export default App;
