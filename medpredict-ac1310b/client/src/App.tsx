import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { ThemeProvider } from "./components/ui/theme-provider"
import { Toaster } from "./components/ui/toaster"
import { AuthProvider } from "./contexts/AuthContext"
import { Login } from "./pages/Login"
import { Register } from "./pages/Register"
import { Layout } from "./components/Layout"
import { ProtectedRoute } from "./components/ProtectedRoute"
import { Home } from "./pages/Home"
import { About } from "./pages/About"
import { PregnancyRisk } from "./pages/PregnancyRisk"
import { Dashboard } from "./pages/Dashboard"
import { LoginDoctor } from "./pages/LoginDoctor"
import { LoginPatient } from "./pages/LoginPatient"
import { Appointments } from "./pages/Appointments"
import { HealthMetrics } from "./pages/HealthMetrics"

function App() {
  return (
    <AuthProvider>
      <ThemeProvider defaultTheme="dark" storageKey="ui-theme">
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/login-doctor" element={<LoginDoctor />} />
            <Route path="/login-patient" element={<LoginPatient />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
              <Route index element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/pregnancy-risk" element={<PregnancyRisk />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/appointments" element={<Appointments />} />
              <Route path="/health-metrics" element={<HealthMetrics />} />
            </Route>
          </Routes>
          <Toaster />
        </Router>
      </ThemeProvider>
    </AuthProvider>
  )
}

export default App