import classes from './task.module.css';

function Task({dettagliTask, elimina, toggle}) {

  // function handleDelete(testo) {
  //   elimina(testo)
  // }

  return (
    <div className='task'>
      <div>
        <p>{dettagliTask.completato ? "Completato" : "Non completato"}</p>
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