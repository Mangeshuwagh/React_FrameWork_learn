// import React from "react";

// const Card = () => {
//   return <>

//   <h1>
//     Hello UI performing
//     </h1></>;
// };
// export default Card;

import React from "react";

const Card = ({ image, title, description, buttonText }) => {
  return (
    <div className="max-w-sm bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition duration-300">
      {/* Image Section */}
      {image && (
        <img src={image} alt={title} className="w-full h-40 object-cover" />
      )}

      {/* Content Section */}
      <div className="p-4">
        <h2 className="text-xl font-bold text-gray-800">{title}</h2>
        <p className="text-gray-600 text-sm mt-2">{description}</p>

        {buttonText && (
          <button className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
            {buttonText}
          </button>
        )}
      </div>
    </div>
  );
};

export default Card;
