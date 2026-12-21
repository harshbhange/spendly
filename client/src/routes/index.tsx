import LoginPage from "@/pages/auth/login"
import RegisterPage from "@/pages/auth/register"
import { BrowserRouter, Routes, Route } from "react-router"

function Dashboard() {
  return <div>Dashboard Page</div>
}

export const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  )
}
