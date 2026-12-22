import { useServerHealth } from "./hooks/use-server-health"
import { AppRoutes } from "./routes"

function App() {
  useServerHealth()
  return (
    <>
      <AppRoutes />
    </>
  )
}

export default App
