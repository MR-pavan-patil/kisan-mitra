import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import LandingPage from './pages/LandingPage'
import DiseasePage from './pages/DiseasePage'
import MandiPage from './pages/MandiPage'
import WeatherPage from './pages/WeatherPage'
import SchemesPage from './pages/SchemesPage'

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ backgroundColor: '#F5EDD8' }} className="min-h-screen">
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/disease" element={<DiseasePage />} />
          <Route path="/mandi" element={<MandiPage />} />
          <Route path="/weather" element={<WeatherPage />} />
          <Route path="/schemes" element={<SchemesPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
