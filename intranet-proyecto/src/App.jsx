import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Login from './pages/login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Colaborador from './components/RH/Colaborador'
import Empresa from './components/RH/Empresa'

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="colaborador" element={<Colaborador />} />
          <Route path="empresa" element={<Empresa />} />
        </Route>
      </Routes>
    </Router>
  )
}
