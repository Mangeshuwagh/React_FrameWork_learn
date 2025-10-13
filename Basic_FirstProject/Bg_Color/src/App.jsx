import { useState } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [color, setColor] = useState("green");

  return (
    <>
      <div
        className=" bg-black w-[100%] h-screen duration-200 "
        style={{ background: color }}
      >
        <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2 ">
          <div className="flex  flex-wrap justify-center gap-3 shadow-lg bg-white px-3 rounded-2xl">
            <button
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
              style={{ background: "red" }}
              onClick={() => setColor("red")}
            >
              Red
            </button>

            <button
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
              style={{ background: "green" }}
              onClick={() => setColor("green")}
            >
              Green
            </button>

            <button
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
              style={{ background: "blue" }}
              onClick={() => setColor("blue")}
            >
              blue
            </button>

            <button
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
              style={{ background: "black" }}
              onClick={() => setColor("black")}
            >
              Black
            </button>

            <button
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
              style={{ background: "gray" }}
              onClick={() => setColor("gray")}
            >
              Gray
            </button>

            <button
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
              style={{ background: "silver" }}
              onClick={() => setColor("silver")}
            >
              silver
            </button>
            <button
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
              style={{ background: "gold" }}
              onClick={() => setColor("gold")}
            >
              golden
            </button>
            <button
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
              style={{ background: "#092321" }}
              onClick={() => setColor("092321")}
            >
              Diffrent
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
