import { createContext, useReducer, useContext } from "react"
import tasksReducer from "./tasksReducer";
import { useFilters } from "./FiltersContext";
// creiamo due contesti: uno per i task e uno per il dispatch delle azioni
const TasksContext = createContext(null);
const TasksDispatchContext = createContext(null);

// prendiamo i task salvati nel localStorage, oppure inizializziamo un array vuoto se non ci sono task salvati
const taskSalvati = JSON.parse(localStorage.getItem("taskSalvati")) || [];

export function TaskProvider({children}) {
  // usiamo useReducer per gestire lo stato dei task e il dispatch delle azioni: passiamo il reducer e lo stato iniziale
  // otteniamo lo stato corrente dei task e la funzione dispatch per aggiornare lo stato
  const [tasks, dispatch] = useReducer(tasksReducer, taskSalvati)

  // forniamo i task e il dispatch ai componenti figli tramite i contesti
  return(
    <TasksContext value={tasks}>
      <TasksDispatchContext value={dispatch}>
        {children}
      </TasksDispatchContext>
    </TasksContext>
  )
}

// hook personalizzato per accedere ai task dal contesto
export function useTasks() {
  return useContext(TasksContext);
}
// hook personalizzato per accedere al dispatch delle azioni sui task dal contesto
export function useTasksDispatch() {
  return useContext(TasksDispatchContext);
}
// Hook personalizzato per ottenere i task filtrati in base ai filtri correnti
export function useFilteredTasks() {
  // otteniamo i task
  const tasks = useTasks();
  // otteniamo i filtri correnti
  const {tipoFiltro, testoFiltro} = useFilters();

  // filtriamo i task in base ai filtri correnti
  let tasksFiltrati = tasks
    .filter(task => {
      if(tipoFiltro === "rimasti") return !task.completato;
      if(tipoFiltro === "completati") return task.completato;
      if(tipoFiltro === "tutti") return true;
    })
    .filter(task => {
      return task.nome.toLowerCase().includes(testoFiltro.toLowerCase());
    });
  // restituiamo i task filtrati
    return tasksFiltrati;
}