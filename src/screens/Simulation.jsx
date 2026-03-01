import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from 'chart.js'
import '../css/simulation.css'

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend)

const navItems = [
  { icon: '🏠', label: 'Dashboard', path: '/dashboard' },
  { icon: '👤', label: 'Patient Data', path: '/patient' },
  { icon: '📊', label: 'Risk Analysis', path: '/risk' },
  { icon: '⚙️', label: 'Simulation', path: '/simulation' },
  { icon: '💊', label: 'Medications', path: '/medications' },
  { icon: '🎯', label: 'Action Plan', path: '/action' },
]

const trajectoryData = {
  labels: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'],
  datasets: [{
    label: 'Risk',
    data: [25, 23, 21, 20, 19, 18, 17, 16, 15, 14, 13],
    backgroundColor: [
      '#6366F1', '#EF4444', '#06B6D4', '#F97316',
      '#3B82F6', '#22C55E', '#8B5CF6', '#0EA5E9',
      '#3B82F6', '#EAB308', '#10B981',
    ],
    borderRadius: 4,
    barThickness: 40,
  }],
}

const trajectoryOptions = {
  plugins: {
    legend: {
      display: true,
      position: 'bottom',
      labels: {
        generateLabels: (chart) => {
          const colors = chart.data.datasets[0].backgroundColor
          return chart.data.labels.map((label, i) => ({
            text: label,
            fillStyle: colors[i],
            strokeStyle: colors[i],
            lineWidth: 0,
            index: i,
          }))
        },
        boxWidth: 12,
        font: { size: 11 },
      },
    },
  },
  scales: {
    x: {
      grid: { display: false },
      ticks: { font: { size: 11 } },
    },
    y: {
      min: 0,
      max: 30,
      ticks: { stepSize: 5 },
      grid: { color: '#F3F4F6', borderDash: [4, 4] },
    },
  },
}

function Simulation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  const [sliders, setSliders] = useState({
    steps: 50,
    weight: 70,
    diet: 50,
    sleep: 65,
    alcohol: 40,
    smoking: 40,
  })

  const handleSlider = (key, value) => {
    setSliders(prev => ({ ...prev, [key]: Number(value) }))
  }

  const handleNavigate = (path) => {
    setMenuOpen(false)
    setTimeout(() => navigate(path), 100)
  }

  const sliderItems = [
    {
      key: 'steps',
      label: 'Daily Steps',
      icon: '👟',
      iconBg: '#EEF2FF',
      min: '0',
      max: '22%',
      current: '3,214 steps',
    },
    {
      key: 'weight',
      label: 'Weight/BMI',
      icon: '🏃',
      iconBg: '#FFF7ED',
      min: '',
      max: '70%',
      current: '82 kg',
    },
    {
      key: 'diet',
      label: 'Diet quality',
      icon: '🥗',
      iconBg: '#F0FDF4',
      min: 'Poor',
      mid: 'Average',
      max: 'Balanced',
      current: '',
    },
    {
      key: 'sleep',
      label: 'Sleep hours per day',
      icon: '🌙',
      iconBg: '#F5F3FF',
      min: '',
      max: '85%',
      current: '2h 45m',
    },
    {
      key: 'alcohol',
      label: 'Alcohol intake',
      icon: '🍷',
      iconBg: '#FFF1F2',
      min: 'None',
      mid: 'Occasional',
      mid2: 'Moderate',
      max: 'Frequent',
      current: '',
    },
    {
      key: 'smoking',
      label: 'Smoking Status',
      icon: '🚭',
      iconBg: '#FFF1F2',
      min: 'Never smoked',
      mid: 'Former smoker',
      mid2: 'Occasional',
      max: 'Daily',
      current: '',
    },
  ]

  return (
    <div className="simulation-screen">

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
      <div className="simulation-main">
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span><span></span><span></span>
        </button>

        <div className="simulation-content">

          {/* Top Row */}
          <div className="sim-top-row">

            {/* Left — Sliders */}
            <div className="sim-card">
              <div className="sim-card-header">
                <h3 className="sim-card-title">Personalized Risk Forecast</h3>
                <button className="btn-sync-sim">Sync with devices</button>
              </div>

              <div className="sliders-list">
                {sliderItems.map((item) => (
                  <div className="slider-item" key={item.key}>
                    <div className="slider-label-row">
                      <span className="slider-label">{item.label}</span>
                      <span className="slider-info">ℹ️</span>
                    </div>
                    <div className="slider-row">
                      <div className="slider-icon-box" style={{ background: item.iconBg }}>
                        {item.icon}
                      </div>
                      <div className="slider-track-wrapper">
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={sliders[item.key]}
                          onChange={(e) => handleSlider(item.key, e.target.value)}
                          className="slider"
                        />
                        <div className="slider-marks">
                          <span>{item.current || item.min}</span>
                          {item.mid && <span>{item.mid}</span>}
                          {item.mid2 && <span>{item.mid2}</span>}
                          <span>{item.max}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — Output */}
            <div className="sim-card output-card">
              <div className="sim-card-header">
                <h3 className="sim-card-title">Output</h3>
                <span className="chip">Weekly ▾</span>
              </div>

              <p className="output-label">Projected Risk based on forecast</p>
              <p className="output-percent">18%</p>
              <p className="output-sub">Projected risk if you maintain your improved habits.</p>

              <div className="output-divider"/>

              <h4 className="output-section-title">Improvement Summary</h4>
              <div className="improvement-row">
                <span className="improvement-label">Absolute Improvement</span>
                <span className="badge green">+ 10%</span>
              </div>
              <div className="improvement-row">
                <span className="improvement-label">Relative Improvement</span>
                <span className="badge green">+ 36%</span>
              </div>
              <div className="improvement-row">
                <span className="improvement-label">Risk Category Shift</span>
                <span className="badge orange">Moderate</span>
              </div>

              <div className="output-divider"/>

              <h4 className="output-section-title">Details</h4>
              <p className="detail-text">
                <span className="detail-blue">More daily steps</span> (+4,800/day) reduced resting BP.
              </p>
              <p className="detail-text">
                <span className="detail-orange">Weight</span> drop from 82kg to 76kg reduced LDL and overall strain.
              </p>
              <p className="detail-text">
                <span className="detail-purple">Sleep</span> improved from 6h12m to 7h45m.
              </p>
              <p className="detail-text">
                <span className="detail-red">Smoking</span> moved from Occasional to Never.
              </p>
              <p className="detail-text">
                <span className="detail-green">Diet</span> quality improved from Poor to Average/Good.
              </p>
            </div>

          </div>

          {/* Risk Trajectory Chart */}
          <div className="sim-card trajectory-card">
            <h3 className="sim-card-title">Risk Trajectory Chart (10-year projection)</h3>
            <div className="trajectory-chart-wrapper">
              <Bar data={trajectoryData} options={trajectoryOptions}/>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Simulation