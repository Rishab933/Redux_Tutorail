import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increaseByamount, increaseByfive, increment } from './redux/features/counterSlice'

const App = () => {

  const dispatch = useDispatch()
  const count = useSelector((state)=>state.counter.value)

  const [num, setNum] = useState(5)

  return (
    <div>
      <h1>{count}</h1>

      <button onClick={()=>{
        dispatch(increment())
      }}>
        Increment
      </button>

      <button onClick={()=>{
        dispatch(decrement())
      }}>
        Decrement
      </button>

      <button onClick={()=>{
        dispatch(increaseByfive())
      }}>Increase by 5</button>

      <input 
      type="number"
      value={num}
      onChange={(e)=>{
        console.log(setNum(e.target.value))
      }}/>

      <button onClick={()=>{
        dispatch(increaseByamount(Number(num)))
      }}>Increase by Amount</button>

    </div>
  )
}

export default App
