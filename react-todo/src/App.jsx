import { useState } from 'react';
import './App.css'
import Task from './Task';
import TaskCounter from './TaskCounter';
import TaskContainer from './TaskContainer';
import TaskForm from './TaskForm';

const taskIniziali = ["Studia React", "Studia CSS", "Studia JS", "Studia HTML"];

function App() {
  const [tasks, setTasks] = useState(taskIniziali);

  const taskList = tasks.map(task => <Task testo={task} elimina={eliminaTask} key={task}/>)

  function aggiungiTask(nuovoTask) {
    setTasks([...tasks, nuovoTask]);
  }

  // function eliminaTask(numeroTask) {
  //   const taskRimanenti = tasks.filter((task, indice) => {
  //     if(indice !== numeroTask) {
  //       return task
  //     }
  //   }) // una copia di tasks, ma senza il primo elemento
  //   setTasks(taskRimanenti);
  // }

  function eliminaTask(testoTask) {
    const taskRimanenti = tasks.filter(task => task !== testoTask) // una copia di tasks, ma senza il primo elemento
    setTasks(taskRimanenti);
  }

  return (
    <>
      <h1 className='title'>I miei task</h1>
      <button onClick={() => aggiungiTask("Fai la spesa")}>Aggiungi task</button>
      <button onClick={() => eliminaTask("Studia CSS")}>Elimina un task</button>
      <main>
        <TaskForm/>
        <TaskCounter numeroTask={tasks.length}/>
        <TaskContainer taskList={taskList}/>
      </main>
    </>
  )
}

export default App
