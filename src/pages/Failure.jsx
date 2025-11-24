import { Link, useSearchParams } from 'react-router-dom'
import { formatCurrency } from '../data/menu.js'

export default function Failure() {
  const [searchParams] = useSearchParams()
  const last = localStorage.getItem('last-order')
  const order = last ? JSON.parse(last) : null

  const tableFromURL = searchParams.get('table')
  const isFromQR = tableFromURL && ['1', '2', '3', '4', '5'].includes(tableFromURL)

  const returnToMenuUrl = isFromQR ? `/?table=${tableFromURL}` : '/'

  return (
    <div className="card" style={{ border: '1px solid #ff4444' }}>
      <h2 style={{ marginTop: 0, color: '#ff4444' }}>پرداخت ناموفق</h2>
      {order ? (
        <div style={{
          background: '#2d1b1b',
          border: '1px solid #ff4444',
          borderRadius: '8px',
          padding: '1rem',
          marginBottom: '1rem'
        }}>
          <p style={{ color: '#ff6666', margin: '0 0 0.5rem 0' }}>
            متاسفانه پرداخت شما با خطا مواجه شد.
          </p>
          <p style={{ margin: '0.25rem 0', color: '#bfbfbf' }}>مبلغ پرداختی: {formatCurrency(order.totals.total)}</p>
          <p style={{ margin: '0.25rem 0', color: '#bfbfbf' }}>روش پرداخت: {order.method === 'cash' ? 'نقدی در محل' : 'آنلاین'}</p>
          <p style={{ margin: '0.25rem 0', color: '#bfbfbf' }}>نام: {order.customer.name}</p>
          <p style={{ margin: '0.25rem 0', color: '#bfbfbf' }}>شماره تماس: {order.customer.phone}</p>
          <p style={{ margin: '0.25rem 0', color: '#bfbfbf' }}>میز: {order.customer.table}</p>
          <p style={{ color: '#ff6666', margin: '1rem 0 0 0', fontSize: '0.9rem' }}>
            اگر مبلغی از حساب شما کسر شده باشد، به صورت خودکار بازگشت داده خواهد شد.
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
