import { useState, useCallback, useEffect, useRef } from "react";

function App() {
  const [lenght, setLenght] = useState(8);
  const [NumberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null);

  const passswordGenrator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (NumberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*(){}+-_=`~";
    for (let index = 1; index <= lenght; index++) {
      // const element = array[index];

      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }

    setPassword(pass);
  }, [lenght, NumberAllowed, charAllowed, setPassword]);

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0,25);
    window.navigator.clipboard.writeText(password);
  }, [password]);

  useEffect(() => {
    passswordGenrator();
  }, [lenght, NumberAllowed, charAllowed, passswordGenrator]);

  return (
    <>
      {/* <h1 className='text-amber-50 text-4xl text-center mt-[40px]'>   Hello Guys i am Coming here one time again</h1> */}

      <div className="w-[100%] max-w-md mx-auto border-2 shadow-md rounded-lg px-4 my-8 text-orange-400 bg-gray-300 ">
        {/* Test */}
        <div className="flex flex-col justify-center text-center  shadow rounded-lg overflow-hidden mb-4">
          <h1 className="text-2xl my-3 ">Password Genrator</h1>
          <input
            type="text"
            value={password}
            className="outline-none w-full py-1 px-3 bg-amber-50 read-only:"
            placeholder="Password"
            ref={passwordRef}
          />
          <button
            className="outline-none bg-blue-600 text-white px-3 py-0.5 shrink-0"
            onClick={copyPasswordToClipboard}
          >
            Copy
          </button>
        </div>

        <div className=" flex text-sm gap-x-2">
          <div className="flex items-center gap-x-1 ">
            <input
              type="range"
              min={6}
              max={100}
              value={lenght}
              className=" cursor-pointer "
              onChange={(e) => setLenght(e.target.value)}
            />
            <label> Lenght: {lenght}</label>
          </div>
          <div className="flex items-center gap-x-1">
            <input
              type="checkbox"
              defaultChecked={NumberAllowed}
              id="numberInput"
              onChange={() => {
                setNumberAllowed((prev) => !prev);
              }}
            />
            <label htmlFor="numberInput">Numbers</label>

            <input
              type="checkbox"
              defaultChecked={charAllowed}
              id="numberInput"
              onChange={() => {
                setCharAllowed((prev) => !prev);
              }}
            />
            <label htmlFor="numberInput">Charters</label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
