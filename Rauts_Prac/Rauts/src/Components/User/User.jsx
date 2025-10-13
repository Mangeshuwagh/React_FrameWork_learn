import React from "react";

import { useParams } from "react-router-dom";

export default function User() {
  const { userid } = useParams();
  return (
    <>
      {" "}
      <div className=" bg-gray-600 text-amber-50 text-3xl p-4">I Am User Components User:{userid}</div>
    </>
  );
}
