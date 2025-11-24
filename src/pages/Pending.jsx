import { Link, useSearchParams } from 'react-router-dom'
import { useEffect } from 'react'
import { formatCurrency } from '../data/menu.js'
import { updateOrderStatus } from '../utils/dataSync.js'

export default function Pending() {
  const [searchParams] = useSearchParams()
  const last = localStorage.getItem('last-order')
  const order = last ? JSON.parse(last) : null

  const tableFromURL = searchParams.get('table')
  const isFromQR = tableFromURL && ['1', '2', '3', '4', '5'].includes(tableFromURL)

  const returnToMenuUrl = isFromQR ? `/?table=${tableFromURL}` : '/'

  // Mark order as pending when pending page loads
  useEffect(() => {
    if (order && order.id) {
      updateOrderStatus(order.id, 'pending')
    }
  }, [order])

  return (
    <div className="card" style={{ border: '1px solid #ffaa00' }}>
      <h2 style={{ marginTop: 0, color: '#ffaa00' }}>سفارش در انتظار</h2>
      {order ? (
        <div style={{
          background: '#2d241b',
          border: '1px solid #ffaa00',
          borderRadius: '8px',
          padding: '1rem',
          marginBottom: '1rem'
        }}>
          <p style={{ color: '#ffcc66', margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', textAlign: 'center' }}>
            <span style={{ fontSize: '1.2rem' }}>💳</span>
            برای تکمیل فرایند سفارش هزینه ذکر شده را به صورت پرداخت در محل بپردازید.
          </p>
          <p style={{ margin: '0.25rem 0', color: '#bfbfbf' }}>مبلغ کل: {formatCurrency(order.totals.total)}</p>
          <p style={{ margin: '0.25rem 0', color: '#bfbfbf' }}>روش پرداخت: {order.method === 'cash' ? 'نقدی در محل' : 'آنلاین'}</p>
          <p style={{ margin: '0.25rem 0', color: '#bfbfbf' }}>نام: {order.customer.name}</p>
          <p style={{ margin: '0.25rem 0', color: '#bfbfbf' }}>شماره تماس: {order.customer.phone}</p>
          <p style={{ margin: '0.25rem 0', color: '#bfbfbf' }}>میز: {order.customer.table}</p>
          <p style={{ color: '#ffcc66', margin: '1rem 0 0 0', fontSize: '0.9rem' }}>
            کارکنان کافه پس از آماده شدن سفارش، مبلغ را دریافت خواهند کرد.
          </p>
        </div>
      ) : (
        <p style={{ color: '#bfbfbf' }}>سفارشی یافت نشد.</p>
      )}
      <div className="divider" />
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <Link to={returnToMenuUrl} style={{
          background: '#111',
          color: '#fff',
          border: '1px solid var(--border)',
          padding: '0.6rem 1rem',
          borderRadius: '8px',
          textDecoration: 'none'
        }}>بازگشت به منو</Link>
      </div>
    </div>
  )
}
