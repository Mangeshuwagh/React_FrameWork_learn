import { useState } from "react";

import InputsBox from "./Components/InputsBox";
import useCurrencyInfo from "./Hooks/useCurrencyInfo";

function App() {
  const [amount, setAmount] = useState(0);
  const [from, setfrom] = useState("usd");
  const [To, setTo] = useState("inr");

  const [convertedAmount, setConvertedAmount] = useState(0);

  const currencyInfo = useCurrencyInfo(from);

  const option = Object.keys(currencyInfo || {});

  const swaping = () => {
    setfrom(To);
    setTo(from);
    setConvertedAmount(amount);
    setAmount(convertedAmount);
  };

  //  setConvertedAmount(amount * useCurrencyInfo[To])

  const convert = () => {
    setConvertedAmount(amount * currencyInfo[To]);
  };

  return (
    <>
      <div
        // className="w-[100%] h-screen  flex justify-center items-center bg-cover bg-no-repeat   "
        className="w-full h-screen flex justify-center items-center bg-cover bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/3532540/pexels-photo-3532540.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')`,
        }}
      >
        <div className=" w-full flex justify-center">
          <div className="w-full max-w-md border border-gray-50 rounded-lg p-5 backdrop-blur-sm bg-white/50 ">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                convert();
              }}
            >
              {/* mangesh */}
              <div className="w-full mb-1">
                {/* <input type=" " /> */}

                <InputsBox
                  label="From"
                  amount={amount}
                  currencyOpention={option}
                  onCurrencyChange={(currency) => setfrom(currency)}
                  selectCurrency={from}
                  onAmountChange={(amount) => setAmount(amount)}
                />
              </div>
              <div className="relative w-full h-0.5">
                <button
                  type="button"
                  className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md  bg-blue-600 text-white px-2 py-0.5"
                  onClick={swaping}
                >
                  {/* {" "} */}
                  swap
                </button>
              </div>
              <div className="w-full mt-1 mb-4">
                <InputsBox
                  label="To"
                  amount={convertedAmount}
                  currencyOpention={option}
                  onCurrencyChange={(currency) => setTo(currency)}
                  // amountDisable
                  selectCurrency={To}
                />
              </div>
              <button
                type="submit"
                className="w-full text-white px-4 py-3 rounded-lg bg-blue-500/80 hover:bg-green-500 transition duration-[1300ms] ease-in-out"
              >
                Convert {from.toUpperCase()} to {To.toUpperCase()}
                {/* Convert to  */}
              </button>
            </form>
          </div>
        </div>
        <div
          className="w-[80%] max-w-xl h-[200px] 
  bg-gradient-to-br from-indigo-500/40 via-blue-500/40 to-purple-500/40 
  border border-white/20 
  backdrop-blur-2xl 
  rounded-3xl 
  shadow-[0_8px_30px_rgb(0,0,0,0.2)] 
  flex flex-col justify-center items-center 
  text-white font-bold text-4xl 
  mx-auto mt-8 p-6
  transition-transform duration-700 hover:scale-105"
        >
          {/* Emoji */}
          <span className="text-7xl animate-bounce drop-shadow-lg">💱</span>

          {/* Result text */}
          <p className="mt-4 text-3xl font-extrabold tracking-wide">
            Result: <span className="text-green-300">{convertedAmount}</span>
          </p>

          {/* Small stylish subtitle */}
          <p className="mt-2 text-lg font-medium text-white/70 italic">
            Converted from {from.toUpperCase()} → {To.toUpperCase()}
          </p>
        </div>
      </div>
    </>
  );
}

export default App;
