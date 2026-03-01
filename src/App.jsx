import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Splash from './screens/splash'
import Onboarding from './screens/onboarding'
import Auth from './screens/Auth'
import Dashboard from './screens/Dashboard'
import PatientData from './screens/PatientData'
import Simulation from './screens/Simulation'
import Medications from './screens/Medications'

function App() {
  return (
    <BrowserRouter>
      <div className="phone-frame">
        <Routes>
          <Route path="/" element={<Splash />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/patient" element={<PatientData />} />
          <Route path="/simulation" element={<Simulation />} />
          <Route path="/medications" element={<Medications />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App