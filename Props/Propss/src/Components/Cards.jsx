import React from "react";

const Cards = ({ channel, btnText = "Visit me" }) => {
  console.log("Props ->" + channel);
  return (
    <>
      <div className="Boxin  w-[100%] h-[100vh] bg-blue-400 flex justify-center items-center flex-col ">
        <div className="Cardscreate   w-[20%] h-[500px] border-[5px] border-amber-50 rounded-[20px]   bg-no-repeat  bg-cover bg-center bg-amber-50 bg-[url('./assets/Backround_Imaes_Carrds.jpg')] flex flex-col justify-end">
          {/* <div className="Pic w-full h-[50%]  rounded-2xl bg-cover bg-center bg-[url('./assets/Backround_Imaes_Carrds.jpg')]"></div> */}

          <h1 className="text-2xl font-medium  mb-[80%]">
            We a Team & team means power
          </h1>

          <p className="text-sm text-balance">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Placeat,
            molestias unde praesentium deleniti, provident qui minus eaque
            obcaecati corporis et ex. Saepe veniam praesentium dolorem vitae sit
          </p>
          {/* <button> Mangesh</button> */}

          {/* <input
            type="button"
            value={"Click_Me"}
            className=" border-2  w-[30%] h-[8.9%] p-2 mt-[4%] ml-[3%] rounded-2xl"
          /> */}

          <input
            type="button"
            value={btnText}
            className="w-[30%] h-[50px] p-2 mt-2 ml-[30%] 
             bg-amber-600 text-white font-semibold rounded-2xl shadow-md
             hover:bg-amber-700 hover:scale-120 hover:shadow-lg
             transition duration-300 ease-in-out cursor-pointer"
          />
        </div>
        <div className="showTherProperty w-[400px] h-[150px] mt-[10px] border-2 border-amber-200 ">
          {channel}
        </div>
      </div>
    </>
  );
};
export default Cards;
