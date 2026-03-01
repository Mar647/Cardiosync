import { useNavigate } from 'react-router-dom'
import '../css/Auth.css'

function Auth() {
  const navigate = useNavigate()

  return (
    <div className="auth-screen">
      <div className="auth-header">
        <h1 className="auth-title">Sign In</h1>
        <p className="auth-subtitle">Sign into your account, enter your email and password</p>
      </div>

      <div className="auth-form">
        <div className="input-group">
          <span className="input-icon">
            <img src="/assets/Icons/email-icon.svg" alt="email" width="18"/>
          </span>
          <input type="email" placeholder="Email" className="input-field"/>
        </div>

        <div className="input-group">
          <span className="input-icon">
            <img src="/assets/Icons/lock-icon.png" alt="lock" width="18"/>
          </span>
          <input type="password" placeholder="Password" className="input-field"/>
        </div>

        <div className="forgot-wrapper">
          <a href="#" className="forgot-link">Forgot password?</a>
        </div>

        <button className="btn-continue" onClick={() => navigate('/dashboard')}>
          Continue
        </button>

        <p className="create-account-text">
          Don't have an account yet?{' '}
          <a href="#" className="create-link">Create an account</a>
        </p>

        <div className="divider">
          <span className="divider-line"></span>
          <span className="divider-text">or</span>
          <span className="divider-line"></span>
        </div>

        <button className="btn-social">
          <img src="/assets/Icons/apple-icon.svg" alt="Apple" width="20"/>
          Sign in with Apple
        </button>

        <button className="btn-social">
          <img src="/assets/Icons/google-icon.svg" alt="Google" width="20"/>
          Sign in with Google
        </button>

        <p className="terms-text">
          By clicking 'continue', I have read and agreed with the{' '}
          <a href="#" className="terms-link">Terms and conditions, Privacy Policy</a>
        </p>
      </div>
    </div>
  )
}

export default Auth