import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../css/patientdata.css'

const navItems = [
  { icon: '🏠', label: 'Dashboard', path: '/dashboard' },
  { icon: '👤', label: 'Patient Data', path: '/patient' },
  { icon: '📊', label: 'Risk Analysis', path: '/risk' },
  { icon: '⚙️', label: 'Simulation', path: '/simulation' },
  { icon: '💊', label: 'Medications', path: '/medications' },
  { icon: '🎯', label: 'Action Plan', path: '/action' },
]

function PatientData() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [dragOver, setDragOver] = useState(false)
  const [fileName, setFileName] = useState(null)
  const [modal, setModal] = useState(null)
  const [agreed, setAgreed] = useState(false)
  const navigate = useNavigate()

  const handleNavigate = (path) => {
    setMenuOpen(false)
    setTimeout(() => navigate(path), 100)
  }

  const handleFile = (e) => {
    const file = e.target.files[0]
    if (file) {
      setFileName(file.name)
      setModal('consent')
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file) {
      setFileName(file.name)
      setModal('consent')
    }
  }

  const handleConsentContinue = () => {
    if (agreed) setModal('uploading')
  }

  return (
    <div className="patient-screen">

      {/* DELETE MODAL */}
      {modal === 'delete' && (
        <div className="modal-overlay">
          <div className="modal">
            <button className="modal-close" onClick={() => setModal(null)}>✕</button>
            <div className="modal-icon blue">✓</div>
            <h3 className="modal-title">Delete Profile</h3>
            <p className="modal-text">Are you sure you want to delete your profile Information?</p>
            <button className="modal-btn" onClick={() => setModal(null)}>Delete</button>
          </div>
        </div>
      )}

      {/* CONSENT MODAL */}
      {modal === 'consent' && (
        <div className="modal-overlay">
          <div className="modal">
            <button className="modal-close" onClick={() => setModal(null)}>✕</button>
            <h3 className="modal-title left">Consent to Process Genetic Data</h3>
            <p className="modal-body-text">
              By uploading your genomic information, you consent to its processing solely for the purpose of analyzing medication response and cardiovascular risk.
            </p>
            <p className="modal-body-text">
              We process this data to provide personalized predictions and recommendations, and it is stored securely with encryption. All data is automatically deleted after the analysis is complete, unless you explicitly choose to save it for future use. By checking the box below, you acknowledge that you understand how your data will be used, stored, and deleted.
            </p>
            <label className="modal-checkbox">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
              />
              I understand and agree
            </label>
            <button
              className="modal-btn"
              onClick={handleConsentContinue}
              style={{ opacity: agreed ? 1 : 0.5 }}
            >
              Continue
            </button>
          </div>
        </div>
      )}

      {/* UPLOADING MODAL */}
      {modal === 'uploading' && (
        <div className="modal-overlay">
          <div className="modal">
            <button className="modal-close" onClick={() => setModal(null)}>✕</button>
            <h3 className="modal-title left">Uploading VCF File</h3>
            {[1, 2, 3].map((i) => (
              <div className="upload-progress-item" key={i}>
                <div className="upload-progress-icon">VCF</div>
                <div className="upload-progress-info">
                  <p className="upload-progress-name">{fileName || 'Oye Chibuzor.VCF'}</p>
                  <div className="progress-bar-track">
                    <div className="progress-bar-fill" style={{ width: '45%' }}></div>
                  </div>
                  <div className="upload-progress-meta">
                    <span>45% done</span>
                    <span>150KB/Sec</span>
                  </div>
                </div>
              </div>
            ))}
            <button className="modal-btn" onClick={() => setModal('success')}>
              Download Report
            </button>
          </div>
        </div>
      )}

      {/* SUCCESS MODAL */}
      {modal === 'success' && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-icon blue">✓</div>
            <h3 className="modal-title">Download Successful</h3>
            <p className="modal-text">Your genomic file has been stored on your device for safe access.</p>
            <button className="modal-btn" onClick={() => setModal(null)}>Continue</button>
          </div>
        </div>
      )}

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
      <div className="patient-main">
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span><span></span><span></span>
        </button>

        <div className="patient-content">
          <h2 className="page-title">Personal details</h2>

          {/* Patient Information */}
          <div className="form-section">
            <h3 className="form-section-title">Patient Information</h3>
            <p className="form-section-sub">This information helps calibrate risk models and reference ranges</p>
            <div className="form-row two-col">
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input type="text" className="form-input"/>
              </div>
              <div className="form-group">
                <label className="form-label">Sex (Male/Female)</label>
                <input type="text" className="form-input"/>
              </div>
            </div>
            <div className="form-row three-col">
              <div className="form-group">
                <label className="form-label">Age</label>
                <input type="number" className="form-input"/>
              </div>
              <div className="form-group">
                <label className="form-label">Height</label>
                <input type="text" className="form-input"/>
              </div>
              <div className="form-group">
                <label className="form-label">Weight</label>
                <input type="text" className="form-input"/>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="form-section">
            <h3 className="form-section-title">Contact Information</h3>
            <p className="form-section-sub">For notifications and Follow ups</p>
            <div className="form-row two-col">
              <div className="form-group">
                <label className="form-label">Email</label>
                <input type="email" className="form-input"/>
              </div>
              <div className="form-group">
                <label className="form-label">Phone number</label>
                <input type="tel" className="form-input"/>
              </div>
            </div>
            <div className="form-row one-col">
              <div className="form-group">
                <label className="form-label">Emergency contact</label>
                <input type="text" className="form-input half"/>
              </div>
            </div>
          </div>

          {/* Medical History */}
          <div className="form-section">
            <h3 className="form-section-title">Medical History</h3>
            <p className="form-section-sub">Answer yes/no</p>
            <div className="form-row two-col">
             {/* Hypertension */}
<div className="form-group">
  <label className="form-label">Hypertension</label>
  <select className="form-select">
    <option value=""></option>
    <option value="yes">Yes</option>
    <option value="no">No</option>
  </select>
</div>

{/* Diabetes */}
<div className="form-group">
  <label className="form-label">Diabetes (Type 1/2)</label>
  <select className="form-select">
    <option value=""></option>
    <option value="yes-type1">Yes — Type 1</option>
    <option value="yes-type2">Yes — Type 2</option>
    <option value="yes-gestational">Yes — Gestational (past or current)</option>
    <option value="yes-notsure">Yes — Not sure of type</option>
    <option value="no">No</option>
  </select>
</div>

{/* High Cholesterol */}
<div className="form-group">
  <label className="form-label">High cholesterol</label>
  <select className="form-select">
    <option value=""></option>
    <option value="yes">Yes</option>
    <option value="no">No</option>
  </select>
</div>

{/* Heart Disease */}
<div className="form-group">
  <label className="form-label">Heart disease</label>
  <select className="form-select">
    <option value=""></option>
    <option value="yes-cad">Yes — Coronary Artery Disease</option>
    <option value="yes-hf">Yes — Heart Failure</option>
    <option value="yes-arrhythmia">Yes — Arrhythmia (e.g., irregular heartbeat)</option>
    <option value="yes-congenital">Yes — Congenital Heart Condition</option>
    <option value="yes-other">Yes — Other / Not sure</option>
    <option value="no">No</option>
  </select>
</div>

{/* Stroke/TIA */}
<div className="form-group">
  <label className="form-label">Stroke/TIA</label>
  <select className="form-select">
    <option value=""></option>
    <option value="yes-ischemic">Yes — Ischemic Stroke</option>
    <option value="yes-hemorrhagic">Yes — Hemorrhagic Stroke</option>
    <option value="yes-notsure">Yes — Not sure of type</option>
    <option value="no">No</option>
  </select>
</div>

{/* Kidney Disease */}
<div className="form-group">
  <label className="form-label">Kidney disease</label>
  <select className="form-select">
    <option value=""></option>
    <option value="yes-ckd">Yes — Chronic Kidney Disease (CKD)</option>
    <option value="yes-stones">Yes — Kidney Stones</option>
    <option value="yes-infections">Yes — Kidney Infections (e.g., recurrent UTIs)</option>
    <option value="yes-polycystic">Yes — Polycystic Kidney Disease</option>
    <option value="yes-notsure">Yes — Not sure of type</option>
    <option value="no">No</option>
  </select>
</div>

{/* Thyroid Disorders */}
<div className="form-group">
  <label className="form-label">Thyroid disorders</label>
  <select className="form-select">
    <option value=""></option>
    <option value="yes-hypo">Yes — Hypothyroidism (underactive thyroid)</option>
    <option value="yes-hyper">Yes — Hyperthyroidism (overactive thyroid)</option>
    <option value="yes-nodules">Yes — Thyroid nodules / goiter</option>
    <option value="yes-notsure">Yes — Not sure of type</option>
    <option value="no">No</option>
  </select>
</div>

{/* Smoking History */}
<div className="form-group">
  <label className="form-label">Smoking history</label>
  <select className="form-select">
    <option value=""></option>
    <option value="never">Never smoked</option>
    <option value="current-daily">Current smoker — daily</option>
    <option value="current-occasional">Current smoker — occasional</option>
    <option value="former">Former smoker</option>
    <option value="secondhand">Exposure to secondhand smoke</option>
  </select>
</div>
            </div>
          </div>

          {/* Vitals */}
          <div className="form-section">
            <div className="vitals-header">
              <div>
                <h3 className="form-section-title">Vitals</h3>
                <p className="form-section-sub">Add your vitals</p>
              </div>
              <button className="btn-sync">Sync with devices</button>
            </div>
            <div className="form-row two-col">
              <div className="form-group">
                <label className="form-label">Blood Pressure (Systolic/Diastolic)</label>
                <input type="text" className="form-input" placeholder="e.g. 120/80"/>
              </div>
              <div className="form-group">
                <label className="form-label">Heart Rate (Resting)</label>
                <input type="text" className="form-input" placeholder="e.g. 72 bpm"/>
              </div>
            </div>
            <div className="form-row one-col">
              <div className="form-group">
                <label className="form-label">Recent Blood Sugar / A1C</label>
                <input type="text" className="form-input half" placeholder="e.g. 5.4%"/>
              </div>
            </div>
          </div>

          {/* Delete Profile */}
          <div className="delete-row">
            <button className="btn-delete" onClick={() => setModal('delete')}>
              Delete Profile
            </button>
          </div>

          {/* Upload Genomic Data */}
          <div className="upload-section">
            <h3 className="form-section-title">Upload Genomic Data (VCF)</h3>
            <div
              className={`upload-area ${dragOver ? 'drag-over' : ''}`}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
            >
              <div className="upload-icon">⬇️</div>
              {fileName ? (
                <p className="upload-text">{fileName}</p>
              ) : (
                <>
                  <p className="upload-text">Choose a File or drag & drop it here</p>
                  <p className="upload-hint">txt, docx, pdf, jpeg, xlsx — Up to 50MB</p>
                </>
              )}
              <label className="btn-browse">
                Browse files
                <input type="file" hidden onChange={handleFile}/>
              </label>
            </div>
          </div>

          {/* Submit */}
          <div className="submit-row">
            <button className="btn-submit" onClick={() => handleNavigate('/dashboard')}>
              Submit
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}

export default PatientData