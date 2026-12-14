import { useState } from 'react';
import './App.css'
import Task from './Task';
import TaskCounter from './TaskCounter';
import TaskContainer from './TaskContainer';
import TaskForm from './TaskForm';
import { nanoid } from "nanoid";

const taskIniziali = [{id: "task-001", nome: "Studia React", completato: false}, {id: "task-002", nome: "Studia CSS", completato: true}];

function App() {
  const [tasks, setTasks] = useState(taskIniziali);

  const taskList = tasks.map(task => <Task 
      dettagliTask={task}  
      elimina={eliminaTask} 
      toggle={toggleTaskCompletato}
      key={task.id}
    />)

  function aggiungiTask(testoTask) {
    const nuovoTask = {
      id: nanoid(),
      nome: testoTask,
      completato: false
    }
    setTasks([...tasks, nuovoTask]);
  }

  function eliminaTask(idTaskDaCancellare) {
    const taskRimanenti = tasks.filter(task => {
      if(task.id !== idTaskDaCancellare) {
        return task
      }
    }) // una copia di tasks, ma senza il primo elemento
    setTasks(taskRimanenti);
  }

  function toggleTaskCompletato(idTask) {
    console.log(idTask);
    // trova il task con questo id e aggiorna la sua proprietà "completato".
    // se era false, portala a true.
    // se era true, portala a false
    // ricorda: devo passare una nuova copia dell'array!
    // SUGGERIMENTO: il nuovo array avrà lo stesso numero di elementi, ma uno cambia...
  }

  // function eliminaTask(testoTask) {
  //   const taskRimanenti = tasks.filter(task => task !== testoTask) // una copia di tasks, ma senza il primo elemento
  //   setTasks(taskRimanenti);
  // }

  return (
    <>
      <h1 className='title'>I miei task</h1>
      <main>
        <TaskForm aggiungi={aggiungiTask}/>
        <TaskCounter numeroTask={tasks.length}/>
        <TaskContainer taskList={taskList}/>
      </main>
    </>
  )
}

export default App
