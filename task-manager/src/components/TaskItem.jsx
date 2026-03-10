function TaskItem({task,deleteTask,toggleTask}){

  let {id,title,brand,description,price,image,priority,completed} = task

  return(
    <div
      className={`p-6 rounded-xl shadow-xl
        ${completed ? "bg-neutral-700 opacity-70" : "bg-neutral-800"}`}
    >

      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLeJT76xTy1AlykhNdX7VdFhTJzUKVSEeuyw&s"
        className="w-full h-44 object-cover rounded-lg mb-4"
      />

      <h2 className="text-xl font-semibold">Name: {title}</h2>
      <p>Brand: {brand}</p>
      <p>{description}</p>
      <p className="font-medium">₹{price}</p>
      <p>Priority: {priority}</p>

      <div className="mt-4">
        <button
          onClick={()=>toggleTask(id)}
          className="bg-green-600 hover:bg-green-700
                     px-4 py-2 rounded-lg mr-3 transition"
        >
          {completed ? "Undo" : "Complete"}
        </button>

        <button
          onClick={()=>deleteTask(id)}
          className="bg-red-600 hover:bg-red-700
                     px-4 py-2 rounded-lg transition"
        >
          Delete
        </button>
      </div>

    </div>
  )
}

export default TaskItem