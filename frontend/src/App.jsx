import React from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import DashBoard from './pages/DashBoard'
import Login from './pages/Login'
import Register from './pages/Register'
import About from './components/About'
import Students from './components/Students'
import Setting from './components/Setting'
import ErrorBoundary from './components/ErrorBoundary'
import { Routes, Route } from 'react-router-dom'
import Crash from './pages/Crash'
import ChatbotPage from "./pages/ChatbotPage";

const App = () => {
  return (
    <>
      <Navbar />

      <div className="flex">
        <Sidebar />

        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<DashBoard />} />
            <Route path="/about" element={<About />} />
            <Route path="/student" element={<Students />} />
            <Route path="/setting" element={<Setting />} />
            <Route path="/crash" element={<Crash />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/chatbot" element={<ChatbotPage />} />
          </Routes>
        </ErrorBoundary>
      </div>

      <Footer />
    </>
  )
}

export default App