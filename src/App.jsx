import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route, Navigate} from 'react-router-dom'
import Dashboard from './Components/Dashboard/dashboard' // Ensure the filename is lowercase 'dashboard' if that's how it is in the folder
import Login from './Components/login/login'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Login is the default page */}
        <Route path="/" element={<div className="Login-theme"><Login/></div>} />
        
        {/* Uncommented Dashboard route */}
        <Route path="/dashboard" element={<div className='Dashboard-theme'><Dashboard /></div>} />
        
        {/* Redirect any unknown URL to Login */}
        <Route path="*" element={<Navigate to ="/" />} />
      </Routes>        
    </BrowserRouter>
  )
}

export default App