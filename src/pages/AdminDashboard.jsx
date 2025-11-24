import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { formatCurrency } from '../data/menu.js'
import { updateOrderStatus } from '../utils/dataSync.js'

export default function AdminDashboard() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedTable, setSelectedTable] = useState('all')
  const navigate = useNavigate()

  // Check authentication
  useEffect(() => {
    const isAuthenticated = localStorage.getItem('adminAuth')
    if (!isAuthenticated) {
      navigate('/admin')
    }
  }, [navigate])

  // Load orders from localStorage
  useEffect(() => {
    const loadOrders = () => {
      const savedOrders = localStorage.getItem('admin-orders')
      if (savedOrders) {
        setOrders(JSON.parse(savedOrders))
      }
      setLoading(false)
    }

    loadOrders()
    
    // Refresh every 5 seconds
    const interval = setInterval(loadOrders, 5000)
    return () => clearInterval(interval)
  }, [])

  // This effect is no longer needed since orders are saved directly in checkout

  const handleLogout = () => {
    localStorage.removeItem('adminAuth')
    navigate('/admin')
  }

  const markAsCompleted = (orderId) => {
    const { updatedOrders } = updateOrderStatus(orderId, 'completed')
    setOrders(updatedOrders)
  }

  const filteredOrders = (selectedTable === 'all' 
    ? orders 
    : orders.filter(order => order.customer.table === selectedTable)
  ).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)) // Sort by newest first

  const totalRevenue = orders
    .filter(order => order.status === 'completed')
    .reduce((sum, order) => sum + order.totals.total, 0)

  const pendingOrders = orders.filter(order => order.status === 'pending').length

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
            <h1 style={{ margin: '0 0 0.5rem 0', fontSize: '2rem' }}>پنل مدیریت</h1>
            <p style={{ color: '#bfbfbf', margin: 0 }}>مدیریت سفارشات و مشتریان</p>
          </div>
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

        {/* Stats Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
          marginBottom: '2rem'
        }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 0.5rem 0', color: '#fff' }}>کل سفارشات</h3>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#fff' }}>
              {orders.length}
            </div>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 0.5rem 0', color: '#ffa500' }}>در انتظار</h3>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ffa500' }}>
              {pendingOrders}
            </div>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 0.5rem 0', color: '#4caf50' }}>درآمد کل</h3>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#4caf50' }}>
              {formatCurrency(totalRevenue)}
            </div>
          </div>
        </div>

        {/* Navigation Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1rem',
          marginBottom: '2rem'
        }}>
          <div 
            className="card" 
            style={{ 
              textAlign: 'center', 
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              border: '1px solid var(--border)'
            }}
            onClick={() => navigate('/admin/revenue')}
            onMouseOver={(e) => {
              e.target.style.borderColor = '#4caf50'
              e.target.style.transform = 'translateY(-2px)'
            }}
            onMouseOut={(e) => {
              e.target.style.borderColor = 'var(--border)'
              e.target.style.transform = 'translateY(0)'
            }}
          >
            <h3 style={{ margin: '0 0 0.5rem 0', color: '#4caf50' }}>📊 درآمد</h3>
            <p style={{ color: '#bfbfbf', margin: 0, fontSize: '0.9rem' }}>
              آمار درآمد روزانه، هفتگی، ماهانه و سالانه
            </p>
          </div>

          <div 
            className="card" 
            style={{ 
              textAlign: 'center', 
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              border: '1px solid var(--border)'
            }}
            onClick={() => navigate('/admin/customers')}
            onMouseOver={(e) => {
              e.target.style.borderColor = '#2196f3'
              e.target.style.transform = 'translateY(-2px)'
            }}
            onMouseOut={(e) => {
              e.target.style.borderColor = 'var(--border)'
              e.target.style.transform = 'translateY(0)'
            }}
          >
            <h3 style={{ margin: '0 0 0.5rem 0', color: '#2196f3' }}>👥 مشتریان</h3>
            <p style={{ color: '#bfbfbf', margin: 0, fontSize: '0.9rem' }}>
              لیست مشتریان و اطلاعات آن‌ها
            </p>
          </div>

          <div 
            className="card" 
            style={{ 
              textAlign: 'center', 
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              border: '1px solid var(--border)'
            }}
            onClick={() => navigate('/admin/payments')}
            onMouseOver={(e) => {
              e.target.style.borderColor = '#ff9800'
              e.target.style.transform = 'translateY(-2px)'
            }}
            onMouseOut={(e) => {
              e.target.style.borderColor = 'var(--border)'
              e.target.style.transform = 'translateY(0)'
            }}
          >
            <h3 style={{ margin: '0 0 0.5rem 0', color: '#ff9800' }}>💳 پرداخت‌ها</h3>
            <p style={{ color: '#bfbfbf', margin: 0, fontSize: '0.9rem' }}>
              لیست پرداخت‌ها و تراکنش‌ها
            </p>
          </div>
        </div>

        {/* Table Filter */}
        <div style={{ marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <span style={{ color: '#bfbfbf', fontSize: '0.9rem' }}>فیلتر بر اساس میز:</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {/* همه میزها */}
              <button
                onClick={() => setSelectedTable('all')}
                style={{
                  background: selectedTable === 'all' ? '#fff' : 'transparent',
                  color: selectedTable === 'all' ? '#000' : '#fff',
                  border: '2px solid #fff',
                  borderRadius: '50%',
                  width: '40px',
                  height: '40px',
                  minWidth: '40px',
                  minHeight: '40px',
                  padding: '0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  outline: 'none'
                }}
                onMouseOver={(e) => {
                  if (selectedTable !== 'all') {
                    e.target.style.background = '#f0f0f0'
                    e.target.style.color = '#000'
                  }
                }}
                onMouseOut={(e) => {
                  if (selectedTable !== 'all') {
                    e.target.style.background = 'transparent'
                    e.target.style.color = '#fff'
                  }
                }}
              >
                ⚪
              </button>
              
              {/* میزهای 1-5 */}
              {[1, 2, 3, 4, 5].map(tableNum => (
                <button
                  key={tableNum}
                  onClick={() => setSelectedTable(tableNum.toString())}
                  style={{
                    background: selectedTable === tableNum.toString() ? '#fff' : '#111',
                    color: selectedTable === tableNum.toString() ? '#000' : '#fff',
                    border: '1px solid #fff',
                    borderRadius: '50%',
                    width: '40px',
                    height: '40px',
                    minWidth: '40px',
                    minHeight: '40px',
                    padding: '0',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '16px',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    outline: 'none'
                  }}
                  onMouseOver={(e) => {
                    if (selectedTable !== tableNum.toString()) {
                      e.target.style.background = '#f0f0f0'
                      e.target.style.color = '#000'
                    }
                  }}
                  onMouseOut={(e) => {
                    if (selectedTable !== tableNum.toString()) {
                      e.target.style.background = '#111'
                      e.target.style.color = '#fff'
                    }
                  }}
                >
                  {tableNum}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Orders List */}
        <div style={{ display: 'grid', gap: '1rem' }}>
          {filteredOrders.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
              <p style={{ color: '#bfbfbf', margin: 0 }}>هیچ سفارشی یافت نشد</p>
            </div>
          ) : (
            filteredOrders.map((order) => (
              <div key={order.id} className="card" style={{
                border: order.status === 'pending' ? '2px solid #ffa500' : '1px solid var(--border)'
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
                      <strong>نام:</strong> {order.customer.name}
                    </p>
                    <p style={{ margin: '0.25rem 0', color: '#bfbfbf' }}>
                      <strong>تلفن:</strong> {order.customer.phone}
                    </p>
                    <p style={{ margin: '0.25rem 0', color: '#bfbfbf' }}>
                      <strong>میز:</strong> {order.customer.table}
                    </p>
                    <p style={{ margin: '0.25rem 0', color: '#bfbfbf' }}>
                      <strong>پرداخت:</strong> {order.method === 'cash' ? 'نقدی' : 'آنلاین'}
                    </p>
                  </div>

                  {/* Order Items */}
                  <div>
                    <h4 style={{ margin: '0 0 0.5rem 0', color: '#fff' }}>سفارشات</h4>
                    {order.items.map((item) => (
                      <div key={item.id} style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginBottom: '0.25rem',
                        color: '#bfbfbf'
                      }}>
                        <span>{item.name} × {item.qty}</span>
                        <span>{formatCurrency(item.price * item.qty)}</span>
                      </div>
                    ))}
                    <div style={{
                      borderTop: '1px solid var(--border)',
                      paddingTop: '0.5rem',
                      marginTop: '0.5rem',
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontWeight: 'bold',
                      color: '#fff'
                    }}>
                      <span>مجموع:</span>
                      <span>{formatCurrency(order.totals.total)}</span>
                    </div>
                  </div>

                  {/* Order Status & Actions */}
                  <div>
                    <h4 style={{ margin: '0 0 0.5rem 0', color: '#fff' }}>وضعیت</h4>
                    <p style={{ margin: '0.25rem 0', color: '#bfbfbf' }}>
                      <strong>زمان:</strong> {order.timestamp}
                    </p>
                    <div style={{
                      display: 'inline-block',
                      padding: '0.25rem 0.5rem',
                      borderRadius: '4px',
                      fontSize: '0.8rem',
                      fontWeight: 'bold',
                      background: order.status === 'pending' ? '#ffa500' : '#4caf50',
                      color: '#000',
                      marginBottom: '1rem'
                    }}>
                      {order.status === 'pending' ? 'در انتظار' : 'تکمیل شده'}
                    </div>
                    
                    {order.status === 'pending' && (
                      <button
                        onClick={() => markAsCompleted(order.id)}
                        style={{
                          background: '#4caf50',
                          color: '#fff',
                          border: 'none',
                          padding: '0.5rem 1rem',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          display: 'block',
                          width: '100%'
                        }}
                      >
                        تکمیل سفارش
                      </button>
                    )}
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
