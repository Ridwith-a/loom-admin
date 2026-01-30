
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Login from './pages/Login'
import Admindash from './pages/Admindash'


function App() {
  

  return (
    <>
      <Routes>
        <Route path='/' element={<Login/>}/>
        <Route path='/admin-dash' element={<Admindash/>}/>
      </Routes>
    </>
  )
}

export default App
