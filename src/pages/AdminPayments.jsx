import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { formatCurrency } from '../data/menu.js'
import { syncPaymentsFromOrders } from '../utils/dataSync.js'

export default function AdminPayments() {
  const [payments, setPayments] = useState([])
  const [loading, setLoading] = useState(true)
  const [filterStatus, setFilterStatus] = useState('all')
  const navigate = useNavigate()

  // Check authentication
  useEffect(() => {
    const isAuthenticated = localStorage.getItem('adminAuth')
    if (!isAuthenticated) {
      navigate('/admin')
    }
  }, [navigate])

  // Load payments from localStorage
  useEffect(() => {
    const loadPayments = () => {
      const savedPayments = localStorage.getItem('admin-payments')
      if (savedPayments) {
        setPayments(JSON.parse(savedPayments))
      }
      setLoading(false)
    }

    loadPayments()
    
    // Refresh every 5 seconds
    const interval = setInterval(loadPayments, 5000)
    return () => clearInterval(interval)
  }, [])

  // Sync payments from orders
  useEffect(() => {
    const updatedPayments = syncPaymentsFromOrders()
    setPayments(updatedPayments)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('adminAuth')
    navigate('/admin')
  }

  const filteredPayments = filterStatus === 'all' 
    ? payments 
    : payments.filter(payment => payment.status === filterStatus)

  const totalRevenue = payments
    .filter(payment => payment.status === 'completed')
    .reduce((sum, payment) => sum + payment.amount, 0)

  const pendingPayments = payments.filter(payment => payment.status === 'pending').length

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
            <h1 style={{ margin: '0 0 0.5rem 0', fontSize: '2rem' }}>پرداخت‌ها</h1>
            <p style={{ color: '#bfbfbf', margin: 0 }}>لیست پرداخت‌ها و تراکنش‌ها</p>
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
            <h3 style={{ margin: '0 0 0.5rem 0', color: '#fff' }}>کل پرداخت‌ها</h3>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#fff' }}>
              {payments.length}
            </div>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 0.5rem 0', color: '#ffa500' }}>در انتظار</h3>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ffa500' }}>
              {pendingPayments}
            </div>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 0.5rem 0', color: '#4caf50' }}>درآمد کل</h3>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#4caf50' }}>
              {formatCurrency(totalRevenue)}
            </div>
          </div>
        </div>

        {/* Status Filter */}
        <div style={{ marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <span style={{ color: '#bfbfbf', fontSize: '0.9rem' }}>فیلتر بر اساس وضعیت:</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {[
                { id: 'all', name: 'همه' },
                { id: 'completed', name: 'تکمیل شده' },
                { id: 'pending', name: 'در انتظار' }
              ].map(status => (
                <button
                  key={status.id}
                  onClick={() => setFilterStatus(status.id)}
                  style={{
                    background: filterStatus === status.id ? '#fff' : '#111',
                    color: filterStatus === status.id ? '#000' : '#fff',
                    border: '1px solid #fff',
                    padding: '0.5rem 1rem',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {status.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Payments List */}
        <div style={{ display: 'grid', gap: '1rem' }}>
          {filteredPayments.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
              <p style={{ color: '#bfbfbf', margin: 0 }}>هیچ پرداختی یافت نشد</p>
            </div>
          ) : (
            filteredPayments.map((payment) => (
              <div key={payment.id} className="card" style={{
                border: payment.status === 'pending' ? '2px solid #ffa500' : 
                        payment.status === 'completed' ? '2px solid #4caf50' : '1px solid var(--border)'
              }}>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '1rem',
                  alignItems: 'start'
                }}>
                  {/* Customer Info */}
                  <div>
                    <h4 style={{ margin: '0 0 0.5rem 0', color: '#fff' }}>اطلاعات مشتری</h4>
                    <p style={{ margin: '0.25rem 0', color: '#bfbfbf' }}>
                      <strong>نام:</strong> {payment.customerName}
                    </p>
                    <p style={{ margin: '0.25rem 0', color: '#bfbfbf' }}>
                      <strong>تلفن:</strong> {payment.customerPhone}
                    </p>
                    <p style={{ margin: '0.25rem 0', color: '#bfbfbf' }}>
                      <strong>میز:</strong> {payment.table}
                    </p>
                  </div>

                  {/* Payment Info */}
                  <div>
                    <h4 style={{ margin: '0 0 0.5rem 0', color: '#fff' }}>اطلاعات پرداخت</h4>
                    <p style={{ margin: '0.25rem 0', color: '#bfbfbf' }}>
                      <strong>مبلغ:</strong> {formatCurrency(payment.amount)}
                    </p>
                    <p style={{ margin: '0.25rem 0', color: '#bfbfbf' }}>
                      <strong>روش:</strong> {payment.method === 'cash' ? 'نقدی' : 'آنلاین'}
                    </p>
                    <p style={{ margin: '0.25rem 0', color: '#bfbfbf' }}>
                      <strong>تاریخ:</strong> {payment.timestamp}
                    </p>
                  </div>

                  {/* Status */}
                  <div>
                    <h4 style={{ margin: '0 0 0.5rem 0', color: '#fff' }}>وضعیت</h4>
                    <div style={{
                      display: 'inline-block',
                      padding: '0.25rem 0.5rem',
                      borderRadius: '4px',
                      fontSize: '0.8rem',
                      fontWeight: 'bold',
                      background: payment.status === 'pending' ? '#ffa500' : '#4caf50',
                      color: '#000',
                      marginBottom: '1rem'
                    }}>
                      {payment.status === 'pending' ? 'در انتظار' : 'تکمیل شده'}
                    </div>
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
