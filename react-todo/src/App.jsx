import { useState } from 'react';
import './App.css'
import Task from './Task';
import TaskCounter from './TaskCounter';
import TaskContainer from './TaskContainer';


const taskIniziali = ["Studia React", "Studia CSS", "Studia JS", "Studia HTML"];

function App() {
  const [tasks, setTasks] = useState(taskIniziali);

  const taskList = tasks.map(task => <Task testo={task}/>)

  function aggiungiTask(nuovoTask) {
    setTasks([...tasks, nuovoTask]);
  }
  
  return (
    <>
      <h1 className='title'>I miei task</h1>
      <button onClick={() => aggiungiTask("Fai la spesa")}>Aggiungi task</button>
      <main>
        <TaskCounter numeroTask={tasks.length}/>
        <TaskContainer taskList={taskList}/>
      </main>
    </>
  )
}

export default App
