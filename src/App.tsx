import BlurBackground from "./components/layout/BlurBackground"
import Header from "./components/layout/Header"
import { FilterProvider } from "./context/FilterContext"
import { AppRoutes } from "./routes"

function App() {

  return (
    <FilterProvider>
      <BlurBackground />
      
      <div className="app-content">
        <Header />
        <AppRoutes />
      </div>
    </FilterProvider>
  )
}

export default App
