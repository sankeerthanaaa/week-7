import TaskItem from "./TaskItem"

function TaskList({tasks,deleteTask,toggleTask}){
  return(
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3
                    gap-6 mt-10 px-4">
      {
        tasks.map(t =>
          <TaskItem
            key={t.id}
            task={t}
            deleteTask={deleteTask}
            toggleTask={toggleTask}
          />
        )
      }
    </div>
  )
}

export default TaskList