import { useState } from "react";

function Contatore() {
  // useState è un hook che permette di gestire lo stato di un componente React
  // il primo elemento dell'array è il valore dello stato
  // il secondo elemento è la funzione per aggiornarlo
  // tra le parentesi di useState si passa il valore iniziale dello stato
  // facciamo un esempio con un numero iniziale impostato a 10
  const [conteggio, aggiornaConteggio] = useState(10);

  return (
    <div>
      {/* Mostra il valore corrente del conteggio */}
      <p>{conteggio}</p>
      {/* Pulsante che chiama la funzione per aggiornare il numero */}
      <button onClick={() => aggiornaConteggio(conteggio + 1)}>Aumenta</button>
    </div>
  )
}

export default Contatore;