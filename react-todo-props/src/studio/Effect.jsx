import { useEffect, useState } from "react"

export default function Effect() {
  // stato per il prodotto corrente che viene caricato dall'API
  const [prodotto, setProdotto] = useState({});
  // stato per l'id del prodotto da caricare
  const [idProdotto, setIdProdotto] = useState(1);
  // stato per il testo dell'input
  const [testoInput, setTestoInput] = useState("");

  // useEffect ci permette di eseguire codice in risposta a cambiamenti di stato o props, o al montaggio del componente
  // Se viene omesso il secondo parametro, useEffect viene eseguito a ogni re-render del componente
  // con un array vuoto come secondo parametro, useEffect viene eseguito solo una volta, al montaggio del componente
  // se specifico qualcosa nell'array, useEffect viene lanciato quando cambia il valore delle variabili inserite nell'array
  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${idProdotto}`)
      .then(risposta => risposta.json())
      .then(data => setProdotto(data))
  }, [idProdotto]);

  return(
    <>
      <button onClick={() => setIdProdotto(idProdotto + 1)}>Prossimo prodotto</button>
      <p>{prodotto.title}</p>
      <p>{prodotto.price}</p>
      <img src={prodotto.image}/>
      <input type="text" value={testoInput} onChange={(event) => setTestoInput(event.target.value)} />
    </>
  )
}