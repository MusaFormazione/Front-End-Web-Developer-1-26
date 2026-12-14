import classes from './task.module.css';

function Task({testo, elimina}) {

  // function handleDelete(testo) {
  //   elimina(testo)
  // }

  return (
    <div className='task'>
      <div>
        <input type="checkbox" name="" id="" />
        <span className={classes.title}>{testo}</span>
      </div>
      <div>
        <button>Modifica</button>
        <button onClick={() => elimina(testo)}>Elimina</button>
      </div>
    </div>
  )  
}
export default Task