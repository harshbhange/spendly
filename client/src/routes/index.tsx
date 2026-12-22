import LoginPage from "@/pages/auth/login"
import RegisterPage from "@/pages/auth/register"
import { BrowserRouter, Routes, Route, Navigate } from "react-router"
import { ProtectedRoute } from "./protected.route"
import Dashboard from "@/pages/dashboard"
import { DashboardLayout } from "@/components/layout/dashboard.layout"
import Transactions from "@/pages/transactions"

export const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/" element={<Navigate to={"/dashboard"} replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/transactions" element={<Transactions />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
