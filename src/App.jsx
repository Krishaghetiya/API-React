import { useState } from 'react'
import Recipe from './Recipe'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Recipe/>
    </>
  )
}

export default App
