import './App.css'
import Task from './Task';
import TaskCounter from './TaskCounter';
import TaskContainer from './TaskContainer';

const tasks = ["Studia React", "Studia CSS", "Studia JS", "Studia HTML"];

function App() {

  const taskList = tasks.map(task => <Task testo={task}/>)

  return (
    <>
      <h1>I miei task</h1>
      <main>
        <TaskCounter numeroTask={4}/>
        <TaskContainer taskList={taskList}/>
      </main>
    </>
  )
}

export default App
