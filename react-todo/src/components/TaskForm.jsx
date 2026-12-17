import { useRef } from "react";

function TaskForm({aggiungi}) {
  // con useRef possiamo ottenere direttamente il valore dell'input senza causare re-render
  const riferimentoInput = useRef(null);

  function handleClick() {
    console.log(riferimentoInput.current.value);
    aggiungi(riferimentoInput.current.value);
  }
  
  return (
    <div>
      <span>Scrivi un task:</span>
      <input 
        ref={riferimentoInput}
        type="text" 
        placeholder="studia HTML..."
      />
      <button onClick={() => handleClick()}>Aggiungi task</button>
    </div>
  ) 
}

export default TaskForm;