import { useState } from "react";

function Counter() {
  // useState ci permette di creare uno stato locale
  // in questo modo abbiamo una variabile di stato "number" e una funzione "setNumber" per aggiornarla
  const [number, setNumber] = useState(0);

  function handleClick(newNumber) {
    if(newNumber >= 0) {
      setNumber(newNumber);
    } else {
      setNumber(0);
    }
  }

  return(
    <>
      <p>{number}</p>
      <button onClick={() => handleClick(number + 1)}>+1</button>
      <button onClick={() => handleClick(number - 1)}>-1</button>
      <button onClick={() => setNumber(0)}>reset</button>
    </>
  )
}  

export default Counter;