import TaskManager from "./components/TaskManager"

function App(){
  return(
    <div className="min-h-screen bg-neutral-900 text-white">
      <h1 className="text-5xl text-center py-8 font-semibold">
        Task Manager
      </h1>
      <TaskManager/>
    </div>
  )
}

export default App