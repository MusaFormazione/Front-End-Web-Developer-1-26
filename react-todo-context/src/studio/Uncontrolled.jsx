import { useRef } from "react";

// componente non controllato: utilizza useRef per accedere direttamente al valore dell'input senza legarlo allo stato
export default function Uncontrolled() {
  // useRef ci permette di creare un riferimento all'input senza legarlo allo stato
  const inputRef = useRef(null);
  
  // handleClick legge il valore corrente dell'input tramite il riferimento creato con useRef. Il componente non viene re-renderizzato quando il valore dell'input cambia.
  function handleClick() {
    console.log(inputRef.current.value);
  }
  
  return (
    <div>
      {/* input non controllato: il valore non è legato allo stato, ma accessibile tramite inputRef */}
      <input type="text" ref={inputRef} />
      <button onClick={() => handleClick()}>Clicca qui</button>
    </div>
  )
}