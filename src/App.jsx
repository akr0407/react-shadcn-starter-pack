import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { config } from './config/config'
import Layout from './components/Layout'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import Dashboard from './pages/dashboard/Dashboard'
// import UnitList from './pages/unit/UnitList'
// import UnitForm from './pages/unit/UnitForm'
// import PegawaiList from './pages/pegawai/PegawaiList'
// import PegawaiForm from './pages/pegawai/PegawaiForm'
// import KompetensiList from './pages/kompetensi/KompetensiList'
// import KompetensiForm from './pages/kompetensi/KompetensiForm'
// import LogbookList from './pages/logbook/LogbookList'
// import LogbookDetail from './pages/logbook/LogbookDetail'
// import LogbookForm from './pages/logbook/LogbookForm'
// import UserList from './pages/user/UserList'
// import UserForm from './pages/user/UserForm'
// import Report from './pages/report/Report'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('authToken')
    const userData = localStorage.getItem('userData')
    const theme = localStorage.getItem('theme')
    
    if (token && userData) {
      setIsAuthenticated(true)
      setUser(JSON.parse(userData))
    }

    if (theme === 'dark') {
      setDarkMode(true)
      document.documentElement.classList.add('dark')
    }
  }, [])

  const toggleTheme = () => {
    const newMode = !darkMode
    setDarkMode(newMode)
    localStorage.setItem('theme', newMode ? 'dark' : 'light')
    
    if (newMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  const logout = () => {
    localStorage.removeItem('authToken')
    localStorage.removeItem('userData')
    setIsAuthenticated(false)
    setUser(null)
  }

  if (!isAuthenticated) {
    return (
      <Router>
        <div className="min-h-screen bg-background">
          <Routes>
            <Route path="/login" element={<Login setIsAuthenticated={setIsAuthenticated} setUser={setUser} />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </div>
      </Router>
    )
  }

  return (
    <Router>
      <Layout user={user} logout={logout} darkMode={darkMode} toggleTheme={toggleTheme}>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          
          {/* Unit Routes */}
          <Route path="/unit" element={<UnitList />} />
          <Route path="/unit/create" element={<UnitForm />} />
          <Route path="/unit/edit/:id" element={<UnitForm />} />
          
          {/* Pegawai Routes */}
          <Route path="/pegawai" element={<PegawaiList />} />
          <Route path="/pegawai/create" element={<PegawaiForm />} />
          <Route path="/pegawai/edit/:id" element={<PegawaiForm />} />
          
          {/* Kompetensi Routes */}
          <Route path="/kompetensi" element={<KompetensiList />} />
          <Route path="/kompetensi/create" element={<KompetensiForm />} />
          <Route path="/kompetensi/edit/:id" element={<KompetensiForm />} />
          
          {/* Logbook Routes */}
          <Route path="/logbook" element={<LogbookList />} />
          <Route path="/logbook/detail/:id" element={<LogbookDetail />} />
          <Route path="/logbook/create" element={<LogbookForm />} />
          <Route path="/logbook/edit/:id" element={<LogbookForm />} />
          
          {/* User Routes */}
          <Route path="/user" element={<UserList />} />
          <Route path="/user/create" element={<UserForm />} />
          <Route path="/user/edit/:id" element={<UserForm />} />
          
          {/* Report Routes */}
          <Route path="/report" element={<Report />} />
          
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App