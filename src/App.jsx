import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import WorkflowBuilder from './pages/WorkflowBuilder'
import Performance from './pages/Performance'
import Marketplace from './pages/Marketplace'
import Login from './pages/Login'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)

  if (!isAuthenticated) {
    return <Login onLogin={(userData) => {
      setIsAuthenticated(true)
      setUser(userData)
    }} />
  }

  return (
    <Layout user={user}>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/builder" element={<WorkflowBuilder />} />
        <Route path="/performance" element={<Performance />} />
        <Route path="/marketplace" element={<Marketplace />} />
      </Routes>
    </Layout>
  )
}

export default App