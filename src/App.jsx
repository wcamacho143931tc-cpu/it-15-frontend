import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route, Navigate} from 'react-router-dom'
import Dashboard from './Components/Dashboard/dashboard'
import Login from './Components/login/login'


function App() {
  return (
        <BrowserRouter>
            <Routes>
            <Route path="/" element ={<div className="Login-theme"><Login/></div>} />
            {/* <Route path="/dashboard" element= {<div className='Dashboard-theme'><Dashboard /></div>} /> */}
            <Route path="*" element={<Navigate to ="/" />} />
            </Routes>        
        </BrowserRouter>

  )
}

export default App
