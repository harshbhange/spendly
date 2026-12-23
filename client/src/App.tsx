import { useServerHealth } from "./hooks/use-server-health"
import { AppRoutes } from "./routes"

function App() {
  useServerHealth()
  return (
    <div>
      <AppRoutes />
    </div>
  )
}

export default App
