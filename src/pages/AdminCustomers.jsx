import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { syncCustomersFromOrders } from '../utils/dataSync.js'

export default function AdminCustomers() {
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  // Check authentication
  useEffect(() => {
    const isAuthenticated = localStorage.getItem('adminAuth')
    if (!isAuthenticated) {
      navigate('/admin')
    }
  }, [navigate])

  // Load and sync customers
  useEffect(() => {
    const loadAndSyncCustomers = () => {
      // First sync customers from orders
      const updatedCustomers = syncCustomersFromOrders()
      setCustomers(updatedCustomers)
      setLoading(false)
    }

    loadAndSyncCustomers()
    
    // Refresh every 2 seconds for faster updates
    const interval = setInterval(loadAndSyncCustomers, 2000)
    return () => clearInterval(interval)
  }, [])

  // Listen for storage changes (when order status is updated)
  useEffect(() => {
    const handleStorageChange = () => {
      const updatedCustomers = syncCustomersFromOrders()
      setCustomers(updatedCustomers)
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('adminAuth')
    navigate('/admin')
  }

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'var(--bg)',
        color: 'var(--fg)'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>در حال بارگذاری...</div>
        </div>
      </div>
    )
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bg)',
      color: 'var(--fg)',
      padding: '1rem'
    }}>
      <div className="container" style={{ maxWidth: '1200px' }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2rem',
          paddingBottom: '1rem',
          borderBottom: '1px solid var(--border)'
        }}>
          <div>
            <h1 style={{ margin: '0 0 0.5rem 0', fontSize: '2rem' }}>مشتریان</h1>
            <p style={{ color: '#bfbfbf', margin: 0 }}>لیست مشتریان و اطلاعات آن‌ها</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button
              onClick={() => navigate('/admin/dashboard')}
              style={{
                background: '#111',
                color: '#fff',
                border: '1px solid #fff',
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              داشبورد
            </button>
            <button
              onClick={handleLogout}
              style={{
                background: '#ff4444',
                color: '#fff',
                border: 'none',
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              خروج
            </button>
          </div>
        </div>

        {/* Stats */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
          marginBottom: '2rem'
        }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 0.5rem 0', color: '#4caf50' }}>کل مشتریان</h3>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#4caf50' }}>
              {customers.length}
            </div>
          </div>
        </div>

        {/* Customers List */}
        <div style={{ display: 'grid', gap: '1rem' }}>
          {customers.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
              <p style={{ color: '#bfbfbf', margin: 0 }}>هیچ مشتری ثبت نشده است</p>
            </div>
          ) : (
            customers
              .sort((a, b) => new Date(b.lastOrder || b.firstOrder) - new Date(a.lastOrder || a.firstOrder)) // Sort by newest first
              .map((customer) => (
              <div key={customer.id} className="card">
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                  gap: '1rem',
                  alignItems: 'start'
                }}
                className="customer-info-grid"
                >
                  <div>
                    <h4 style={{ margin: '0 0 0.5rem 0', color: '#fff' }}>اطلاعات شخصی</h4>
                    <p style={{ margin: '0.25rem 0', color: '#bfbfbf' }}>
                      <strong>نام:</strong> {customer.name}
                    </p>
                    <p style={{ margin: '0.25rem 0', color: '#bfbfbf' }}>
                      <strong>شماره تماس:</strong> {customer.phone}
                    </p>
                  </div>

                  <div>
                    <h4 style={{ margin: '0 0 0.5rem 0', color: '#fff' }}>آمار سفارشات</h4>
                    <p style={{ margin: '0.25rem 0', color: '#bfbfbf' }}>
                      <strong>تعداد سفارشات:</strong> {customer.totalOrders}
                    </p>
                    <p style={{ margin: '0.25rem 0', color: '#bfbfbf' }}>
                      <strong>مجموع خرید:</strong> {customer.totalSpent.toLocaleString('fa-IR')} ریال
                    </p>
                  </div>

                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
