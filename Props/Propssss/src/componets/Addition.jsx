import React from "react";

export default function Addition({ First_number, Second_number }) {
  let addition = First_number + Second_number;
  let musltiplication = First_number * Second_number;
  let divide = 0;

  if (Second_number != 0 && First_number > Second_number) {
    divide = First_number / Second_number;
  }

  return (
    <>
      <h1>
        {" "}
        Fisrt number {First_number}+ Second_number{Second_number} =={" "}
      </h1>

      <h1>{`Addition ${addition}`}</h1>
      <h1>{`Multiplication  ${musltiplication}`}</h1>
      <h1>{`Divideation  ${divide}`}</h1>
    </>
  );
}
