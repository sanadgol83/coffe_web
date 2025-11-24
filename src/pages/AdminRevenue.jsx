import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { formatCurrency } from '../data/menu.js'

export default function AdminRevenue() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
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
    
    // Refresh every 2 seconds for faster updates
    const interval = setInterval(loadOrders, 2000)
    return () => clearInterval(interval)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('adminAuth')
    navigate('/admin')
  }

  const getRevenueData = () => {
    const completedOrders = orders.filter(order => order.status === 'completed')
    
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
    const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000)
    const yearAgo = new Date(today.getTime() - 365 * 24 * 60 * 60 * 1000)

    const daily = completedOrders
      .filter(order => {
        const orderDate = new Date(order.timestamp)
        return orderDate >= today
      })
      .reduce((sum, order) => sum + order.totals.total, 0)

    const weekly = completedOrders
      .filter(order => {
        const orderDate = new Date(order.timestamp)
        return orderDate >= weekAgo
      })
      .reduce((sum, order) => sum + order.totals.total, 0)

    const monthly = completedOrders
      .filter(order => {
        const orderDate = new Date(order.timestamp)
        return orderDate >= monthAgo
      })
      .reduce((sum, order) => sum + order.totals.total, 0)

    const yearly = completedOrders
      .filter(order => {
        const orderDate = new Date(order.timestamp)
        return orderDate >= yearAgo
      })
      .reduce((sum, order) => sum + order.totals.total, 0)

    const total = completedOrders
      .reduce((sum, order) => sum + order.totals.total, 0)

    return { daily, weekly, monthly, yearly, total }
  }

  const getOrderCounts = () => {
    const completedOrders = orders.filter(order => order.status === 'completed')
    
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
    const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000)
    const yearAgo = new Date(today.getTime() - 365 * 24 * 60 * 60 * 1000)

    const daily = completedOrders
      .filter(order => {
        const orderDate = new Date(order.timestamp)
        return orderDate >= today
      }).length

    const weekly = completedOrders
      .filter(order => {
        const orderDate = new Date(order.timestamp)
        return orderDate >= weekAgo
      }).length

    const monthly = completedOrders
      .filter(order => {
        const orderDate = new Date(order.timestamp)
        return orderDate >= monthAgo
      }).length

    const yearly = completedOrders
      .filter(order => {
        const orderDate = new Date(order.timestamp)
        return orderDate >= yearAgo
      }).length

    const total = completedOrders.length

    return { daily, weekly, monthly, yearly, total }
  }

  const revenue = getRevenueData()
  const counts = getOrderCounts()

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
            <h1 style={{ margin: '0 0 0.5rem 0', fontSize: '2rem' }}>گزارش درآمد</h1>
            <p style={{ color: '#bfbfbf', margin: 0 }}>آمار درآمد و فروش</p>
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

        {/* Revenue Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1rem',
          marginBottom: '2rem'
        }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 0.5rem 0', color: '#4caf50' }}>درآمد روزانه</h3>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#4caf50' }}>
              {formatCurrency(revenue.daily)}
            </div>
            <div style={{ color: '#bfbfbf', fontSize: '0.9rem' }}>
              {counts.daily} سفارش
            </div>
          </div>

          <div className="card" style={{ textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 0.5rem 0', color: '#2196f3' }}>درآمد هفتگی</h3>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2196f3' }}>
              {formatCurrency(revenue.weekly)}
            </div>
            <div style={{ color: '#bfbfbf', fontSize: '0.9rem' }}>
              {counts.weekly} سفارش
            </div>
          </div>

          <div className="card" style={{ textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 0.5rem 0', color: '#ff9800' }}>درآمد ماهانه</h3>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ff9800' }}>
              {formatCurrency(revenue.monthly)}
            </div>
            <div style={{ color: '#bfbfbf', fontSize: '0.9rem' }}>
              {counts.monthly} سفارش
            </div>
          </div>

          <div className="card" style={{ textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 0.5rem 0', color: '#9c27b0' }}>درآمد سالانه</h3>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#9c27b0' }}>
              {formatCurrency(revenue.yearly)}
            </div>
            <div style={{ color: '#bfbfbf', fontSize: '0.9rem' }}>
              {counts.yearly} سفارش
            </div>
          </div>

          <div className="card" style={{ textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 0.5rem 0', color: '#fff' }}>درآمد کل</h3>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#fff' }}>
              {formatCurrency(revenue.total)}
            </div>
            <div style={{ color: '#bfbfbf', fontSize: '0.9rem' }}>
              {counts.total} سفارش
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
