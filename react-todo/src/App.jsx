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
  // ci servono 3 stati: elenco dei task, tipo di filtro (per i pulsanti) e testo del filtro
  const [tipoFiltro, setTipoFiltro] = useState("tutti");
  const [testoFiltro, setTestoFiltro] = useState("");
  
  const tasks = useTasks();

  // ogni volta che tasks cambia, lo salviamo nel localStorage per avere i task persistenti anche dopo il refresh della pagina o la chiusura del browser
  useEffect(() => {
    localStorage.setItem("taskSalvati", JSON.stringify(tasks))
  }, [tasks]);

  // prima di renderizzare, filtriamo i task in base al tipo di filtro e al testo del filtro
  let tasksFiltrati = tasks
    .filter(task => {
      if(tipoFiltro === "rimasti") return !task.completato;
      if(tipoFiltro === "completati") return task.completato;
      if(tipoFiltro === "tutti") return true;
    })
    .filter(task => {
      return task.nome.toLowerCase().includes(testoFiltro.toLowerCase());
    });



  return (
    <>
      <h1 className='title'>I miei task</h1>
      <main>
        <TaskForm/>
        <Filters impostaFiltro={setTipoFiltro} filtroAttuale={tipoFiltro}/>
        <TextFilter testo={testoFiltro} aggiornaTesto={setTestoFiltro}/>
        
        <TaskContainer taskList={tasksFiltrati}/>
        <Card>
          <DettagliUtente/>
        </Card>
        <PulsanteUtente/>
      </main>
    </>
  )
}

export default App
