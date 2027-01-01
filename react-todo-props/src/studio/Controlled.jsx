import { useState } from "react";

// componente controllato: utilizza lo stato per gestire il valore dell'input e mostra un messaggio di errore in base alla lunghezza del testo
export default function Controlled() {
  // quando cambia il valore di un input, il componente aggiorna lo stato e verifica la validità del testo. questo causa un re-render del componente ogni volta che l'input cambia
  // Ottimo per validare input in tempo reale e fornire feedback immediato all'utente
  const [testoInput, setTestoInput] = useState("Davide Bonifacio");
  const [error, setError] = useState("");

  function handleInput(testo) {
    setTestoInput(testo);
    testo.length < 8 ? setError("Il campo deve avere almeno 8 caratteri") : setError("Campo valido!");
  }
  
  return (
    <div>
      <input type="text" value={testoInput} onChange={(event) => handleInput(event.target.value)} />
      <p>{error}</p>
    </div>
  )
}