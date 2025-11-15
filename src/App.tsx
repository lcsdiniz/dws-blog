import Header from "./components/layout/Header"
import { FilterProvider } from "./context/FilterContext"
import { AppRoutes } from "./routes"

function App() {

  return (
    <FilterProvider>
      <div className="page-background">
        <div className="blur-bottom" />
      </div>
      
      <div className="app-content">
        <Header />
        <AppRoutes />
      </div>
    </FilterProvider>
  )
}

export default App
