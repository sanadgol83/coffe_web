import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AdminLogin() {
  const [credentials, setCredentials] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    // Simple authentication (in real app, this would be server-side)
    if (credentials.username === 'admin' && credentials.password === 'admin123') {
      localStorage.setItem('adminAuth', 'true')
      navigate('/admin/dashboard')
    } else {
      setError('نام کاربری یا رمز عبور اشتباه است')
    }
    
    setLoading(false)
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--bg)',
      color: 'var(--fg)'
    }}>
      <div className="card" style={{ width: '100%', maxWidth: '400px', margin: '1rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ margin: '0 0 0.5rem 0', fontSize: '1.8rem' }}>پنل ادمین</h1>
          <p style={{ color: '#bfbfbf', margin: 0 }}>ورود به سیستم مدیریت</p>
        </div>

        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#bfbfbf' }}>
              نام کاربری
            </label>
            <input
              type="text"
              value={credentials.username}
              onChange={(e) => setCredentials(prev => ({ ...prev, username: e.target.value }))}
              placeholder="نام کاربری را وارد کنید"
              style={{
                width: '100%',
                background: '#0d0d0d',
                color: 'var(--fg)',
                border: '1px solid var(--border)',
                padding: '0.75rem',
                borderRadius: '8px',
                fontSize: '1rem'
              }}
              required
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#bfbfbf' }}>
              رمز عبور
            </label>
            <input
              type="password"
              value={credentials.password}
              onChange={(e) => setCredentials(prev => ({ ...prev, password: e.target.value }))}
              placeholder="رمز عبور را وارد کنید"
              style={{
                width: '100%',
                background: '#0d0d0d',
                color: 'var(--fg)',
                border: '1px solid var(--border)',
                padding: '0.75rem',
                borderRadius: '8px',
                fontSize: '1rem'
              }}
              required
            />
          </div>

          {error && (
            <div style={{
              background: '#2d1b1b',
              border: '1px solid #ff4444',
              color: '#ff6666',
              padding: '0.75rem',
              borderRadius: '6px',
              marginBottom: '1rem',
              fontSize: '0.9rem'
            }}>
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              background: loading ? '#333' : '#fff',
              color: loading ? '#999' : '#000',
              border: '1px solid #fff',
              padding: '0.75rem',
              borderRadius: '8px',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            {loading ? 'در حال ورود...' : 'ورود'}
          </button>
        </form>

        <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
          <small style={{ color: '#bfbfbf' }}>
            برای تست: admin / admin123
          </small>
        </div>
      </div>
    </div>
  )
}
