import { useRef, useState } from 'react';
import classes from './task.module.css';
import { useTasksDispatch } from "./TasksContext";

// componente per visualizzare un singolo task nella lista
// riceve i dettagli del task, mentre le azioni di modifica, eliminazione e toggle vengono gestite tramite il dispatch del contesto
function Task({dettagliTask}) {
  const [modificaAttiva, setModificaAttiva] = useState(false);
  const inputRef = useRef(null);
  const dispatch = useTasksDispatch();

  function handleModifica() {
    // gestire lo stato di visibilità dell'input e del pulsante di update del task
    setModificaAttiva(() => !modificaAttiva);
    modificaAttiva && inputRef.current.focus();
  }

  function handleSalva() {
    // creiamo un nuovo oggetto task aggiornato con il nome modificato
    const taskAggiornato = {
      ...dettagliTask,
      nome: inputRef.current.value, 
    }
    // inviamo l'azione di modifica al dispatch del contesto
    dispatch({type: "modifica", payload: taskAggiornato});
    // chiudiamo la modalità di modifica
    setModificaAttiva(() => !modificaAttiva)
  }

  return (
    <div className='task'>
      <div>
        <input type="checkbox" defaultChecked={dettagliTask.completato} onChange={() => dispatch({type: "toggle", payload: dettagliTask.id})}/>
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
        <button onClick={() => dispatch({type: "elimina", payload: dettagliTask.id})}>Elimina</button>
      </div>
    </div>
  )  
}
export default Task