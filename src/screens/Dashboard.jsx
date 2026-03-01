import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Doughnut, Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from 'chart.js'
import '../css/dashboard.css'

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement)

const donutData = {
  datasets: [
    {
      data: [22, 78],
      backgroundColor: ['#FF4444', '#FECACA'],
      borderWidth: 0,
      cutout: '75%',
      radius: '100%',
    },
    {
      data: [18, 82],
      backgroundColor: ['#8B5CF6', '#EDE9FE'],
      borderWidth: 0,
      cutout: '60%',
      radius: '85%',
    },
    {
      data: [12, 88],
      backgroundColor: ['#F97316', '#FED7AA'],
      borderWidth: 0,
      cutout: '45%',
      radius: '70%',
    },
    {
      data: [10, 90],
      backgroundColor: ['#3B82F6', '#BFDBFE'],
      borderWidth: 0,
      cutout: '30%',
      radius: '55%',
    },
  ],
}

const barData = {
  labels: ['Blood Pressure', 'LDL Cholesterol', 'Physical Activity', 'Genetics'],
  datasets: [{
    data: [82, 65, 40, 88],
    backgroundColor: ['#FF6B6B', '#FFA500', '#FFA500', '#FF6B6B'],
    borderRadius: 4,
    barThickness: 20,
  }],
}

const barOptions = {
  indexAxis: 'y',
  plugins: { legend: { display: false } },
  scales: {
    x: { display: false, max: 100 },
    y: {
      ticks: { font: { size: 11 }, color: '#6B7280' },
      grid: { display: false },
    },
  },
}

const medications = [
  { name: 'Atorvastatin (Statin)', note: 'No SLCO1B1 variants detected', status: 'Safe', color: 'safe' },
  { name: 'Warfarin', note: 'CYP2C9 variant requires dose adjustment', status: 'Caution', color: 'caution' },
  { name: 'Clopidogrel', note: 'Poor metabolizer - reduced efficacy.', status: 'Avoid', color: 'avoid' },
]

const activities = [
  { icon: '⚠️', title: 'Risk Update', desc: '+2.4% increase in cardiovascular risk this week', time: 'Today', bg: '#FFF3E0' },
  { icon: '📈', title: 'New BP Reading Synced', desc: '132/86 mmHg added to your health record', time: 'Yesterday', bg: '#E8F5E9' },
  { icon: '💊', title: 'Medication Alert', desc: 'Warfarin flagged, CYP2C9 variant requires dose adjustment', time: 'Yesterday', bg: '#FCE4EC' },
  { icon: '🧬', title: 'Genetic Profile Updated', desc: 'SLCO1B1 insights refreshed no new risk variants', time: 'Today', bg: '#EDE7F6' },
  { icon: '👟', title: 'Steps Synced', desc: '3,214 steps recorded today', time: '2 days ago', bg: '#E3F2FD' },
]

const navItems = [
  { icon: '🏠', label: 'Dashboard', path: '/dashboard' },
  { icon: '👤', label: 'Patient Data', path: '/patient' },
  { icon: '📊', label: 'Risk Analysis', path: '/risk' },
  { icon: '⚙️', label: 'Simulation', path: '/simulation' },
  { icon: '💊', label: 'Medications', path: '/medications' },
  { icon: '🎯', label: 'Action Plan', path: '/action' },
]

function Dashboard() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('All')
  const navigate = useNavigate()

  const handleNavigate = (path) => {
    setMenuOpen(false)
    setTimeout(() => navigate(path), 100)
  }

  return (
    <div className="dashboard-screen">

      {/* Sidebar */}
      <div className={`sidebar ${menuOpen ? 'open' : ''}`}>
        <button className="sidebar-close" onClick={() => setMenuOpen(false)}>✕</button>
        <h2 className="sidebar-logo">Cardiosync</h2>
        <nav className="sidebar-nav">
          {navItems.map((item, i) => (
            <button
              key={i}
              className="sidebar-item"
              onClick={() => handleNavigate(item.path)}
            >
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

      {/* Main Content */}
      <div className="dashboard-main">

        {/* Hamburger */}
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span><span></span><span></span>
        </button>

        <div className="dashboard-content">

          {/* Search + Bell */}
          <div className="top-bar">
            <div className="search-bar">
              <span>🔍</span>
              <input type="text" placeholder="Search" className="search-input"/>
            </div>
            <button className="bell-btn">🔔</button>
          </div>

          {/* Greeting */}
          <div className="greeting">
            <p className="greeting-sub">Good Morning</p>
            <h2 className="greeting-name">Oye Chibuzor</h2>
          </div>

          {/* Summary Strip */}
          <h3 className="section-title">Top Summary Strip</h3>
          <div className="summary-strip">
            <div className="summary-card">
              <p className="summary-label">Current Risk Score</p>
              <p className="summary-value red">28%</p>
            </div>
            <div className="summary-card">
              <p className="summary-label">Blood Pressure</p>
              <p className="summary-value">145/90 <span className="unit">mmHg</span></p>
            </div>
            <div className="summary-card">
              <p className="summary-label">Genetic Risk</p>
              <p className="summary-value">04 <span className="unit">genome risk rating</span></p>
            </div>
            <div className="summary-card">
              <p className="summary-label">Lifestyle Score</p>
              <p className="summary-value">62/100</p>
            </div>
          </div>

          {/* Charts Row */}
          <div className="charts-row">

            {/* Risk Overview */}
            <div className="chart-card">
              <div className="chart-header">
                <p className="chart-title">Risk Overview</p>
                <span className="chip">Weekly ▾</span>
              </div>
              <p className="risk-percent">28% <span className="risk-sub">+2.4% from last week</span></p>
              <div className="risk-chart-body">
                <div className="donut-wrapper">
                  <Doughnut data={donutData} options={{ plugins: { legend: { display: false } } }}/>
                </div>
                <div className="donut-legend">
                  <p className="legend-item"><span className="legend-dot" style={{background:'#FF4444'}}></span>Sedentary Lifestyle +22%</p>
                  <p className="legend-item"><span className="legend-dot" style={{background:'#8B5CF6'}}></span>Genetic Risk +18%</p>
                  <p className="legend-item"><span className="legend-dot" style={{background:'#F97316'}}></span>Air Quality +12%</p>
                  <p className="legend-item"><span className="legend-dot" style={{background:'#3B82F6'}}></span>Blood Pressure +10%</p>
                </div>
              </div>
              <div className="risk-badge">⚠️ Moderate Risk</div>
            </div>

            {/* Contributing Factors */}
            <div className="chart-card">
              <div className="chart-header">
                <p className="chart-title">Contributing Factors</p>
                <span className="chip">Weekly ▾</span>
              </div>
              <div className="bar-wrapper">
                <Bar data={barData} options={barOptions}/>
              </div>
              <div className="stats-row">
                <div className="stat-item">
                  <p className="stat-icon">💧</p>
                  <p className="stat-label">Blood Pressure</p>
                  <span className="stat-badge high">▲ High</span>
                  <p className="stat-value">145/90 <span className="stat-unit">mmHg</span></p>
                </div>
                <div className="stat-item">
                  <p className="stat-icon">🧪</p>
                  <p className="stat-label">LDL Cholesterol</p>
                  <span className="stat-badge moderate">▲ Moderate</span>
                  <p className="stat-value">143 <span className="stat-unit">mg/dL</span></p>
                </div>
                <div className="stat-item">
                  <p className="stat-icon">🏃</p>
                  <p className="stat-label">Physical Activity</p>
                  <span className="stat-badge moderate">▲ Moderate</span>
                  <p className="stat-value">3,000 <span className="stat-unit">steps/day</span></p>
                </div>
                <div className="stat-item">
                  <p className="stat-icon">🧬</p>
                  <p className="stat-label">Genetics</p>
                  <span className="stat-badge high">▲ High</span>
                  <p className="stat-value">4 risk-related <span className="stat-unit">SNPs</span></p>
                </div>
              </div>
            </div>

          </div>

          {/* Medication Status */}
          <div className="section-card">
            <h3 className="section-title">Medication Status</h3>
            <div className="med-row">
              {medications.map((med, i) => (
                <div key={i} className="med-card">
                  <span className="med-icon">💊</span>
                  <p className="med-name">{med.name}</p>
                  <p className="med-note">{med.note}</p>
                  <span className={`med-badge ${med.color}`}>{med.status}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="section-card">
            <h3 className="section-title">Recent Activity</h3>
            <div className="activity-tabs">
              {['All', 'Risk', 'Vitals', 'Medications', 'Genetics'].map(tab => (
                <button
                  key={tab}
                  className={`activity-tab ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="activity-list">
              {activities.map((a, i) => (
                <div key={i} className="activity-item">
                  <div className="activity-icon-wrapper" style={{ background: a.bg }}>
                    {a.icon}
                  </div>
                  <div className="activity-text">
                    <p className="activity-title">{a.title}</p>
                    <p className="activity-desc">{a.desc}</p>
                  </div>
                  <span className="activity-time">{a.time}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Dashboard