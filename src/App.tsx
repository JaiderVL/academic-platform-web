import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import AlumnosPage from './pages/AlumnosPage'
import MateriasPage from './pages/MateriasPage'
import NotasPage from './pages/NotasPage'
import { ToastProvider } from './contexts/ToastContext'


function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <div className="app">
          <nav className="navbar">
            <div className="navbar-brand">
               Gestión Académica
            </div>
            <div className="nav-links">
              <NavLink to="/" end>Alumnos</NavLink>
              <NavLink to="/materias">Materias</NavLink>
              <NavLink to="/notas">Notas</NavLink>
            </div>
          </nav>

          <main className="main-content">
            <Routes>
              <Route path="/" element={<AlumnosPage />} />
              <Route path="/materias" element={<MateriasPage />} />
              <Route path="/notas" element={<NotasPage />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </ToastProvider>
  )
}

export default App
