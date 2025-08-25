
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Header from './Components/Header'
import Counter from './Pages/Counter'
import CounterFooter from './Components/CounterFooter'



function App() {


  return (
    <>
    <Header/>
    <Routes>
<Route path={'/'} element={<Counter/>}/>

    </Routes>
  <CounterFooter/>
  

    </>
  )
}

export default App
