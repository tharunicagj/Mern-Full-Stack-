import React from 'react'
import { Link } from 'react-router-dom'



function Navbar()  {
  return (
    <nav className="bg-blue-500 text-2xl p-4 text-white">
        <h1 className="text-xl font-bold">Student Management System</h1>
        <h1 className="text-xl font-Italic">Welcome Tharunica</h1>
        <Link to="/" className="mt-3 p-4">DashBoard</Link>
        <Link to="/about" className="mt-3 p-4">About</Link>
        <Link to="/student" className="mt-3 p-4">Students</Link>
        <Link to="/setting" className="mt-3 p-4">Settings</Link>
                  
            
    </nav>
    
  )
}

export default Navbar