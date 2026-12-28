import { nanoid } from "nanoid"

// il reducer gestisce le azioni sui task: aggiungi, elimina, modifica, toggle
// ogni chiamata al reducer passa 2 argomenti: lo stato corrente e l'azione da eseguire.
// lo stato corrente è un array di task, l'azione è un oggetto con type e payload.
// il type indica quale azione eseguire: "aggiungi", "elimina", "modifica", "toggle"
// il payload contiene i dati necessari per eseguire l'azione: per "aggiungi" è il nome del task, per "elimina" è l'id del task, per "modifica" è l'oggetto task modificato, per "toggle" è l'id del task.
export default function tasksReducer(tasks, action) {
  switch(action.type) {
    case "aggiungi":
      const nuovoTask = {
        id: nanoid(),
        nome: action.payload,
        completato: false
      }
      return [...tasks, nuovoTask];
    case "elimina":
      const taskRimanenti = tasks.filter(task => {
        if(task.id !== action.payload) {
          return task
        }
      }) // una copia di tasks, ma senza il primo elemento
      return taskRimanenti;
    case "modifica":
      const taskModificati = tasks.map(task => {
        // se l'id del task corrente corrisponde a quello del payload, restituisci il task modificato
        if(task.id === action.payload.id) {
          return action.payload
        }
        return task;
      })
      return taskModificati;
    case "toggle":
      const taskAggiornati = tasks.map(task => {
        if(task.id === action.payload) {
          return {...task, completato: !task.completato} // se era false, portala a true, se era true, portala a false.
        }
        return task
      });
      return taskAggiornati;
    default:
      return new Error(`Questo tipo di azione non esiste: ${action.type}`)
  }
}
