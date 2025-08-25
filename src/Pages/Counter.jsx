import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrementCounter, incrementByAmount, incrementCounter, reset } from '../Redux/CounterSlice'


function Counter() {
  const [amount, setAmount] = useState(0)
  const count = useSelector((state) => state.counter.count)
  const dispatch = useDispatch()

  const handleSubmit = () => {
    if (amount) {
      dispatch(incrementByAmount(+amount))
    }
    else {
      alert("Please enter the amount")
    }

  }
  return (
    <div className='min-h-screen mx-auto flex justify-center items-center'>
      <div className="bg-black text-white p-8 rounded-lg shadow-lg w-full max-w-md text-center">
        <h1 className="text-3xl font-bold mb-4">Counter App</h1>
        <p className="text-5xl font-semibold mb-6">{count}</p>
        <div className="flex justify-center gap-4">
          <button onClick={() => dispatch(incrementCounter())} className="bg-black hover:bg-white hover:text-black text-white rounded-full px-4 py-2 shadow">Increment+
          </button>
          <button onClick={() => dispatch(decrementCounter())} className="bg-black hover:bg-white hover:text-black text-white rounded-full px-4 py-2 shadow">
            Decrement−
          </button>
          <button onClick={() => dispatch(reset())} className="bg-black hover:bg-white hover:text-black text-white rounded-full px-4 py-2 shadow">
            Reset
          </button>
        </div>

      </div>
      <div className='flex mt-20 ms-20 justify-center'>
        <input type="text" placeholder='Enter amount' className='form-control rounded shadow ' onChange={e => setAmount(e.target.value)} />
        <button className='rounded px-2 py-2 bg-black text-white' onClick={handleSubmit} >Check</button>
      </div>
    </div>
  )
}

export default Counter
