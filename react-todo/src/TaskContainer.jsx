function TaskContainer({taskList}) {

  return(
    <>
      {taskList.length > 0 ? (
        <section> 
          {taskList}
        </section>
      ) : (
        <h3>Nessun task nella lista!</h3>
      )}
    </>
  )
}

export default TaskContainer