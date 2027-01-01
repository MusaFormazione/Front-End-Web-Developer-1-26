import TaskCounter from "./TaskCounter"
import Task from "./Task"
import { useFilteredTasks } from "./TasksContext"
// componente per visualizzare la lista dei task
// riceve un array di task come prop "taskList"
function TaskContainer() {
  // otteniamo la lista dei task filtrati dal contesto
  const taskList = useFilteredTasks();
  // creiamo la lista dei componenti Task da renderizzare
  const tasks = taskList.map(task => <Task 
      dettagliTask={task}  
      key={task.id}
    />)

  return(
    <>
      {taskList.length > 0 ? (
        <>
          <TaskCounter numeroTask={taskList.length}/>
          <section> 
            {tasks}
          </section>
        </>
      ) : (
        <h3>Nessun task nella lista!</h3>
      )}
    </>
  )
}

export default TaskContainer