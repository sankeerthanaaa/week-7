import { useState } from "react"
import AddTaskForm from "./AddTaskForm"
import TaskList from "./TaskList"

function TaskManager(){

  const [tasks,setTasks] = useState([])

  function addTask(task){
    setTasks([...tasks,task])
  }

  function deleteTask(id){
    setTasks(tasks.filter(t=>t.id!==id))
  }

  function toggleTask(id){
    setTasks(
      tasks.map(t =>
        t.id === id ? {...t,completed:!t.completed}:t
      )
    )
  }

  let total = tasks.length
  let completed = tasks.filter(t => t.completed).length

  return(
    <div className="px-6">
      <AddTaskForm addTask={addTask}/>

      <p className="text-lg text-center mt-6">
        Total: {total} | Completed: {completed}
      </p>

      <TaskList
        tasks={tasks}
        deleteTask={deleteTask}
        toggleTask={toggleTask}
      />
    </div>
  )
}

export default TaskManager