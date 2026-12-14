import { useState, useRef } from "react";

function TaskForm({aggiungi}) {
  // console.log('ciao!!!')
  const riferimentoInput = useRef(null);

  function handleClick() {
    console.log(riferimentoInput.current.value);
    aggiungi(riferimentoInput.current.value);
  }

  // const [nome, setNome ] = useState("Davide");
  // function handleChange(nuovoNome) {
  //   console.log(nuovoNome)
  //   setNome(nuovoNome)
  // }
  
  return (
    <div>
      <span>Scrivi un task:</span>
      <input 
        // value={nome}
        // onChange={(evento) => setNome(evento.target.value)} 
        ref={riferimentoInput}
        type="text" 
        placeholder="studia HTML..."
      />
      <button onClick={() => handleClick()}>Aggiungi task</button>
      {/* <p>Ciao {nome}</p> */}
    </div>
  ) 
}

export default TaskForm;