import './App.css'
import LoginForm from './pages/Login/LoginForm'
import SignupForm from './pages/Signup/Signup'
import { Route, Routes } from 'react-router-dom'
import Dashboard from './pages/Dashboard/Dashboard'
import Navbar from './components/Navbar/Navbar'
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute'

function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
          <Route path="/" element={<LoginForm />}/>
          <Route path="/signup" element={<SignupForm />}/>
          <Route path="/dashboard" element={<ProtectedRoute> <Dashboard /> </ProtectedRoute>}/>
      </Routes>
      </div>
  )
}

export default App
