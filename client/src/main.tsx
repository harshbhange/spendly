import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import "./index.css"
import App from "./App.tsx"
import { ThemeProvider } from "@/components/theme-provider.tsx"

import { Slide, ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import { AuthProvider } from "./context/auth.context.tsx"
import { SidebarProvider } from "./context/sidebar.context.tsx"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SidebarProvider>

      <ThemeProvider>
        <ToastContainer
          position="top-center"
          autoClose={5000}
          hideProgressBar
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss={false}
          draggable
          pauseOnHover={false}
          theme="light"
          transition={Slide}
        />
        <AuthProvider>
          <App />
        </AuthProvider>
      </ThemeProvider>
    </SidebarProvider>
  </StrictMode>
)
