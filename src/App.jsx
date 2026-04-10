import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const handleClick = ()=>{
    setCount((count)=>count+1)
  }

  const handleDecrease = ()=>{
    if(count<=0){
      return
    }
    setCount((count)=>count-1)
  }
  const handleReset = ()=>{
    setCount(0)
  }
  return (
    <>
      <section id="center">
        <div className="hero">
          <p>{count}</p>
          <button onClick={handleClick}>Plus</button>
          <button onClick={handleDecrease}>Minus</button>
          <button onClick={handleReset}>Reset</button>
        </div>
      
       
      </section>
    </>
  )
}

export default App
