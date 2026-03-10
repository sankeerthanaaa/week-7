import { useEffect, useRef } from "react"

function SearchBar({onSearch}){

  const inputRef = useRef(null)   // DOM access
  const timerRef = useRef(null)   // debounce timer

  // auto focus input when page loads
  useEffect(() => {
    inputRef.current.focus()
  }, [])

  function handleChange(e){
    let value = e.target.value

    // debounce logic
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      onSearch(value)
    }, 500)
  }

  return(
    <div className="flex justify-center mb-10">
      <input
        ref={inputRef}
        type="text"
        placeholder="Search country..."
        onChange={handleChange}
        className="w-full md:w-1/2 p-4 rounded-full
                   bg-white text-sky-900
                   border border-sky-300
                   shadow-md focus:outline-none
                   focus:ring-2 focus:ring-sky-400"
      />
    </div>
  )
}

export default SearchBar