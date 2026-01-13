import { useState } from 'react'
import './App.css'
import Product from './Products'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Product />
     <h1>Hello Arpan !</h1>
    </>
  )
}

export default App
