import { useState } from "react";

function TaskForm() {
  console.log('ciao!!!')
  const [nome, setNome ] = useState("Davide");
  function handleClick() {
    
  }
  // function handleChange(nuovoNome) {
  //   console.log(nuovoNome)
  //   setNome(nuovoNome)
  // }
  
  return (
    <div>
      <span>Scrivi il tuo nome:</span>
      <input 
        value={nome}
        onChange={(evento) => setNome(evento.target.value)} 
        type="text" 
        placeholder="studia HTML..."
      />
      <button onClick={() => handleClick()}>Aggiungi task</button>
      <p>Ciao {nome}</p>
    </div>
  ) 
}

export default TaskForm;