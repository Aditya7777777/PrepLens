import { useState } from "react"
import "../auth.form.scss"
import { useNavigate, Link } from "react-router"
import {useAuth} from '../hooks/useAuth'


const Login = () => {

  const {loading,handleLogin} = useAuth()
  const navigate = useNavigate() 

  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")
  const [error,setError] = useState("")
  const [submitting,setSubmitting] = useState(false)

  const handleSubmit = async(e) =>{
    e.preventDefault()
    setError("")
    setSubmitting(true)
    try {
      await handleLogin({email,password})
      navigate('/app')
    } catch (err) {
      setError(err.response?.data?.message || "Unable to log in.")
    } finally {
      setSubmitting(false)
    }
  }

  if(loading){
    return <main className="loading-screen" role="status"><h1>Checking your account...</h1></main>
  }
  
  return (
    <main className="auth-page">
      <header className="auth-nav">
        <Link className="auth-nav__brand" to="/" aria-label="PrepLens home">
          <span className="auth-nav__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M12 3.5 14.2 9.8 20.5 12l-6.3 2.2L12 20.5l-2.2-6.3L3.5 12l6.3-2.2L12 3.5Z" /></svg>
          </span>
          PrepLens
          <span className="auth-nav__caption">AI Career Coach</span>
        </Link>
        <p className="auth-nav__hint">New to PrepLens? <Link to="/register">Create account</Link></p>
      </header>

      <section className="auth-layout">
        <div className="auth-story">
          <span className="auth-story__eyebrow">YOUR NEXT INTERVIEW, IN FOCUS</span>
          <h1>Pick up where your next opportunity begins.</h1>
          <p>Sign in to revisit your interview plans, explore your strengths, and keep preparing with purpose.</p>
          <ul className="auth-story__points">
            <li>Role-specific interview questions</li>
            <li>Insights tailored to your experience</li>
            <li>Your reports, ready when you are</li>
          </ul>
        </div>

        <div className="form-container">
          <h2>Welcome back</h2>
          <p>Sign in to continue your preparation.</p>

          <form className="auth-form" onSubmit={handleSubmit}>
            {error && <p className="auth-form-error" role="alert">{error}</p>}
            <div className="input-group">
              <label htmlFor="email" className="label">Email address</label>
              <input
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                placeholder="you@example.com"
                className="input"
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="password" className="label">Password</label>
              <input
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                id="password"
                name="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                className="input"
                required
              />
            </div>

            <button className="auth-submit" type="submit" disabled={submitting}>
              {submitting ? "Signing in..." : "Sign in"} {!submitting && <span aria-hidden="true">→</span>}
            </button>
          </form>

          <p className="auth-form-footer">Don't have an account? <Link to="/register">Create one</Link></p>
        </div>
      </section>
    </main>
  )
}

export default Login