import Header from "./components/layout/Header"
import { AppRoutes } from "./routes"

function App() {

  return (
    <>
      <div className="page-background">
        <div className="blur-bottom" />
      </div>
      <div className="app-content">
        <Header />
        <AppRoutes />
      </div>
    </>
  )
}

export default App
