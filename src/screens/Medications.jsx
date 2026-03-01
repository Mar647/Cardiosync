import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../css/medications.css'

const navItems = [
  { icon: '🏠', label: 'Dashboard', path: '/dashboard' },
  { icon: '👤', label: 'Patient Data', path: '/patient' },
  { icon: '📊', label: 'Risk Analysis', path: '/risk' },
  { icon: '⚙️', label: 'Simulation', path: '/simulation' },
  { icon: '💊', label: 'Medications', path: '/medications' },
  { icon: '🎯', label: 'Action Plan', path: '/action' },
]

const medicationTable = [
  { name: 'Atorvastatin', genetic: 'Normal metabolizer', absolute: '12%', relative: '35%', status: 'Optimal', color: 'optimal' },
  { name: 'Clopidogrel', genetic: 'Poor', absolute: '4%', relative: '10%', status: 'Low Benefits', color: 'low' },
  { name: 'Lisinopril', genetic: 'Intermediate', absolute: '8%', relative: '20%', status: 'High Value', color: 'high' },
  { name: 'Metoprolol', genetic: 'Normal', absolute: '6%', relative: '15%', status: 'Moderate', color: 'moderate' },
  { name: 'Losartan', genetic: 'Normal', absolute: '7%', relative: '18%', status: 'High Value', color: 'high' },
  { name: 'Amlodipine', genetic: 'Intermediate', absolute: '5%', relative: '12%', status: 'Moderate', color: 'moderate' },
  { name: 'Warfarin', genetic: 'Sensitive', absolute: '3%', relative: '8%', status: 'Caution', color: 'caution' },
]

function Medications() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  const handleNavigate = (path) => {
    setMenuOpen(false)
    setTimeout(() => navigate(path), 100)
  }

  return (
    <div className="medications-screen">

      {/* Sidebar */}
      <div className={`sidebar ${menuOpen ? 'open' : ''}`}>
        <button className="sidebar-close" onClick={() => setMenuOpen(false)}>✕</button>
        <h2 className="sidebar-logo">Cardiosync</h2>
        <nav className="sidebar-nav">
          {navItems.map((item, i) => (
            <button key={i} className="sidebar-item" onClick={() => handleNavigate(item.path)}>
              <span className="sidebar-icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button className="sidebar-item" onClick={() => handleNavigate('/profile')}>
            <span className="sidebar-icon">👤</span><span>Profile</span>
          </button>
          <button className="sidebar-item" onClick={() => handleNavigate('/help')}>
            <span className="sidebar-icon">❓</span><span>Help</span>
          </button>
          <button className="sidebar-item" onClick={() => handleNavigate('/')}>
            <span className="sidebar-icon">🚪</span><span>Log out</span>
          </button>
        </div>
      </div>

      {/* Main */}
      <div className="medications-main">
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span><span></span><span></span>
        </button>

        <div className="medications-content">

          {/* Table */}
          <div className="med-table-card">
            <h2 className="page-title">Medication Status</h2>
            <div className="table-wrapper">
              <table className="med-table">
                <thead>
                  <tr>
                    <th>Medication</th>
                    <th>Genetic Response</th>
                    <th>Absolute Improvement</th>
                    <th>Relative Improvement</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {medicationTable.map((med, i) => (
                    <tr key={i}>
                      <td className="med-name-cell">{med.name}</td>
                      <td className="med-genetic-cell">{med.genetic}</td>
                      <td>{med.absolute}</td>
                      <td>{med.relative}</td>
                      <td>
                        <span className={`status-badge ${med.color}`}>
                          {med.color === 'caution' ? '▲ ' : '● '}
                          {med.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Middle Row */}
          <div className="med-detail-row">

            {/* Atorvastatin Medication */}
            <div className="med-detail-card">
              <h3 className="detail-card-title">Atorvastatin Medication</h3>
              <div className="detail-divider"/>
              <div className="detail-drug-name">
                <span className="detail-drug-icon">💊</span>
                <span className="detail-drug-label">Atorvastatin</span>
              </div>
              <div className="detail-info-list">
                <p className="detail-info-item">
                  <span className="detail-info-key">Drug Class:</span> Statin (HMG-CoA reductase inhibitor)
                </p>
                <p className="detail-info-item">
                  <span className="detail-info-key">Dosage:</span> 20 mg once daily (typical starting dose)
                </p>
                <p className="detail-info-item">
                  <span className="detail-info-key">Timing:</span> Evening, with or without food
                </p>
              </div>
            </div>

            {/* Monitoring Safety */}
            <div className="med-detail-card">
              <h3 className="detail-card-title">Monitoring / Safety</h3>
              <div className="detail-divider"/>
              <div className="monitoring-list">
                <p className="monitoring-item">
                  <span className="monitoring-key">Liver Function Tests (LFTs):</span> baseline, then periodically
                </p>
                <p className="monitoring-item">
                  <span className="monitoring-key">Cholesterol Levels:</span> check LDL, HDL, total cholesterol periodically
                </p>
                <p className="monitoring-item">
                  <span className="monitoring-key">Creatine Kinase (CK):</span> only if muscle pain occurs
                </p>
              </div>
            </div>

          </div>

          {/* Bottom Full Width */}
          <div className="med-full-card">

            <div className="full-section">
              <h3 className="full-section-title">Common Side Effects</h3>
              <div className="full-divider"/>
              <p className="full-section-text">Mild muscle aches, headache, GI discomfort</p>
            </div>

            <div className="full-section">
              <h3 className="full-section-title">Warnings</h3>
              <div className="full-divider"/>
              <p className="full-section-text">Rare: severe muscle breakdown (rhabdomyolysis), liver injury</p>
              <p className="full-section-text">If genetic variants affecting metabolism (e.g., SLCO1B1) exist, dose may need adjustment</p>
            </div>

            <div className="full-section">
              <h3 className="full-section-title">Recommended Actions</h3>
              <div className="full-divider"/>
              <p className="full-section-text">Take consistently at the same time each day</p>
              <p className="full-section-text">Combine with lifestyle improvements (diet, exercise) for maximum effect</p>
              <p className="full-section-text">Report any unusual muscle pain or jaundice to a healthcare provider</p>
            </div>

          </div>

        </div>
      </div>
    </div>
  )
}

export default Medications