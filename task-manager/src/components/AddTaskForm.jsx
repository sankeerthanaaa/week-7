import { useState } from "react"

function AddTaskForm({addTask}){

  const [title,setTitle] = useState("")
  const [priority,setPriority] = useState("")
  const [error,setError] = useState("")

  function handleSubmit(e){
    e.preventDefault()

    if(title.trim().length < 3){
      setError("Minimum 3 characters required")
      return
    }

    addTask({
      id:Date.now(),
      title,
      priority,
      completed:false,
      image:"https://via.placeholder.com/400",
      brand:"Generic",
      description:"Sample task description",
      price:999
    })

    setTitle("")
    setPriority("")
    setError("")
  }

  return(
    <form
      onSubmit={handleSubmit}
      className="bg-neutral-800 p-6 rounded-xl shadow-xl
               flex flex-col md:flex-row gap-4
    items-center justify-center max-w-5xl mx-auto"
    >

      <input
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={(e)=>setTitle(e.target.value)}
        className="border border-neutral-600 bg-neutral-900
                   p-3 rounded-lg w-full md:w-1/3"
                />

      <select
        value={priority}
        onChange={(e)=>setPriority(e.target.value)}
        className="border border-neutral-600 bg-neutral-900
                   p-3 rounded-lg w-full md:w-1/4"
      >
        <option value="">Select Priority</option>
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <button
        className="border-2 border-white px-6 py-3 rounded-xl
                   hover:bg-white hover:text-black transition"
      >
        Add Task
      </button>

      {error && (
        <p className="text-red-400 w-full text-center">
          {error}
        </p>
      )}

    </form>
  )
}

export default AddTaskForm