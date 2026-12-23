import { useRef } from "react";

function TaskForm({aggiungi}) {
  // con useRef possiamo ottenere direttamente il valore dell'input senza causare re-render
  const riferimentoInput = useRef(null);

  function handleKey(evento) {
    // console.log(evento.key)
    // controlla se l'utente ha premuto invio
    if(evento.key === "Enter") {
      // aggiungiamo il task, svuotiamo l'input, rimettiamo il focus
      handleAggiuntaTask();
    }
  }

  function handleAggiuntaTask() {
    // console.log(riferimentoInput.current.value);
    aggiungi(riferimentoInput.current.value);
    // svuotiamo l'input
    riferimentoInput.current.value = "";
    // mettiamo il focus per scrivere direttamente nell'input
    riferimentoInput.current.focus();
  }
  
  return (
    <div>
      <span>Scrivi un task:</span>
      <input 
        ref={riferimentoInput}
        type="text" 
        placeholder="studia HTML..."
        onKeyUp={(evento) => handleKey(evento)}
      />
      <button onClick={() => handleAggiuntaTask()}>Aggiungi task</button>
    </div>
  ) 
}

export default TaskForm;