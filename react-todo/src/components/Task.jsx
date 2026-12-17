import classes from './task.module.css';

// componente per visualizzare un singolo task nella lista
// riceve i dettagli del task, una funzione per eliminarlo e una funzione per togglarne lo stato completato come props
function Task({dettagliTask, elimina, toggle}) {

  return (
    <div className='task'>
      <div>
        <input type="checkbox" defaultChecked={dettagliTask.completato} onChange={() => toggle(dettagliTask.id)}/>
        <span className={`${classes.title} ${dettagliTask.completato ? classes.completed : ''}`}>
          {dettagliTask.nome}
        </span>
      </div>
      <div>
        <button>Modifica</button>
        <button onClick={() => elimina(dettagliTask.id)}>Elimina</button>
      </div>
    </div>
  )  
}
export default Task