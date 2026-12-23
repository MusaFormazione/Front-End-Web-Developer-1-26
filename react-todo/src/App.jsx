import { useState, useEffect } from 'react';
import { nanoid } from "nanoid";
import './App.css'
import Task from './components/Task';
import TaskCounter from './components/TaskCounter';
import TaskContainer from './components/TaskContainer';
import TaskForm from './components/TaskForm';
import Filters from './components/Filters';
import TextFilter from './components/TextFilter';
import Card from './studio/Card';
import DettagliUtente from './studio/DettagliUtente';

// App riceve i task iniziali come prop
function App({taskIniziali}) {
  // ci servono 3 stati: elenco dei task, tipo di filtro (per i pulsanti) e testo del filtro
  const [tasks, setTasks] = useState(taskIniziali);
  const [tipoFiltro, setTipoFiltro] = useState("tutti");
  const [testoFiltro, setTestoFiltro] = useState("");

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

  // creiamo la lista dei componenti Task da renderizzare
  const taskList = tasksFiltrati.map(task => <Task 
      dettagliTask={task}  
      elimina={eliminaTask} 
      toggle={toggleTaskCompletato}
      modifica={modificaTask}
      key={task.id}
    />)

  // funzione per aggiungere un nuovo task
  function aggiungiTask(testoTask) {
    const nuovoTask = {
      id: nanoid(),
      nome: testoTask,
      completato: false
    }
    setTasks([...tasks, nuovoTask]);
  }

  // funzione per eliminare un task
  function eliminaTask(idTaskDaCancellare) {
    const taskRimanenti = tasks.filter(task => {
      if(task.id !== idTaskDaCancellare) {
        return task
      }
    }) // una copia di tasks, ma senza il primo elemento
    setTasks(taskRimanenti);
  }

  function modificaTask(taskModificato) {
    const taskAggiornati = tasks.map(taskOriginale => {
      if(taskOriginale.id === taskModificato.id) {
        return taskModificato
      }
      return taskOriginale;
    })
    setTasks(taskAggiornati)
  }

  // funzione per cambiare lo stato di completamento di un task
  function toggleTaskCompletato(idTask) {
    const taskAggiornati = tasks.map(task => {
      if(task.id === idTask) {
        task.completato = !task.completato; // se era false, portala a true, se era true, portala a false.
      }
      return task
    });
    setTasks(taskAggiornati);
  }

  return (
    <>
      <h1 className='title'>I miei task</h1>
      <main>
        <TaskForm aggiungi={aggiungiTask}/>
        <Filters impostaFiltro={setTipoFiltro} filtroAttuale={tipoFiltro}/>
        <TextFilter testo={testoFiltro} aggiornaTesto={setTestoFiltro}/>
        <TaskCounter numeroTask={tasksFiltrati.length}/>
        <TaskContainer taskList={taskList}/>
        <Card>
          <DettagliUtente/>
        </Card>
      </main>
    </>
  )
}

export default App
