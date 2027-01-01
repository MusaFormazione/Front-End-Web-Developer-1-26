import { useRef, useState } from 'react';
import classes from './task.module.css';

// componente per visualizzare un singolo task nella lista
// riceve i dettagli del task, una funzione per eliminarlo e una funzione per togglarne lo stato completato come props
function Task({dettagliTask, elimina, modifica, toggle}) {
  const [modificaAttiva, setModificaAttiva] = useState(false);
  const inputRef = useRef(null);

  function handleModifica() {
    // gestire lo stato di visibilità dell'input e del pulsante di update del task
    setModificaAttiva(() => !modificaAttiva);
    modificaAttiva && inputRef.current.focus();
  }

  function handleSalva() {
    const taskAggiornato = {
      ...dettagliTask,
      nome: inputRef.current.value, 
    }
    modifica(taskAggiornato);
    setModificaAttiva(() => !modificaAttiva)
  }

  return (
    <div className='task'>
      <div>
        <input type="checkbox" defaultChecked={dettagliTask.completato} onChange={() => toggle(dettagliTask.id)}/>
        {
          modificaAttiva ? (
            <>
              <input type='text' ref={inputRef} defaultValue={dettagliTask.nome}/>
              <button onClick={() => handleSalva()}>Salva</button>
            </>
          ) : (
            <span className={`${classes.title} ${dettagliTask.completato ? classes.completed : ''}`}>
              {dettagliTask.nome}
            </span>
          ) 
        }
        
      </div>
      <div>
        <button onClick={() => handleModifica()}>Modifica</button>
        <button onClick={() => elimina(dettagliTask.id)}>Elimina</button>
      </div>
    </div>
  )  
}
export default Task