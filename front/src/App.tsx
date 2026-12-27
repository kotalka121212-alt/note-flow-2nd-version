import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const handleClick = () => {
    setCount(v => v +1)
  }


  return (
    <>
    <button onClick={handleClick}>count:{count}</button>
    <h3>salo</h3>
    </>
  )
}

export default App
