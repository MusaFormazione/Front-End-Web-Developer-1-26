import { useState, useEffect, useReducer, useContext } from 'react';
import { nanoid } from "nanoid";
import './App.css'
import Task from './components/Task';
import TaskContainer from './components/TaskContainer';
import TaskForm from './components/TaskForm';
import Filters from './components/Filters';
import TextFilter from './components/TextFilter';
import Card from './studio/Card';
import DettagliUtente from './studio/DettagliUtente';
import PulsanteUtente from './studio/PulsanteUtente';
import { useTasks } from './components/TasksContext'; 

// App riceve i task iniziali come prop
function App() {
  const tasks = useTasks();

  // ogni volta che tasks cambia, lo salviamo nel localStorage per avere i task persistenti anche dopo il refresh della pagina o la chiusura del browser
  useEffect(() => {
    localStorage.setItem("taskSalvati", JSON.stringify(tasks))
  }, [tasks]);

  return (
    <>
      <h1 className='title'>I miei task</h1>
      <main>
        <TaskForm/>
        <Filters/>
        <TextFilter/>
        
        <TaskContainer/>
        {/* <Card>
          <DettagliUtente/>
        </Card>
        <PulsanteUtente/> */}
      </main>
    </>
  )
}

export default App
