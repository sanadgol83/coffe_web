import { Link, useSearchParams } from 'react-router-dom'
import { useEffect } from 'react'
import { formatCurrency } from '../data/menu.js'
import { updateOrderStatus } from '../utils/dataSync.js'

export default function Success() {
  const [searchParams] = useSearchParams()
  const last = localStorage.getItem('last-order')
  const order = last ? JSON.parse(last) : null
  
  // Check if user came from QR code (has table parameter)
  const tableFromURL = searchParams.get('table')
  const isFromQR = tableFromURL && ['1', '2', '3', '4', '5'].includes(tableFromURL)
  
  // Create return URL with table parameter if from QR code
  const returnUrl = isFromQR ? `/?table=${tableFromURL}` : '/'

  // Don't auto-complete orders - let admin approve them
  // useEffect(() => {
  //   if (order && order.id) {
  //     updateOrderStatus(order.id, 'completed')
  //   }
  // }, [order])
  
  return (
    <div className="card">
      <h2 style={{marginTop:0}}>پرداخت موفق</h2>
      {order ? (
        <div>
          <p>مبلغ پرداختی: {formatCurrency(order.totals.total)}</p>
          <p>روش پرداخت: {order.method === 'cash' ? 'نقدی در محل' : 'آنلاین'}</p>
          <p>نام: {order.customer.name}</p>
          <p>شماره تماس: {order.customer.phone}</p>
          <p>میز: {order.customer.table}</p>
          <div style={{
            background: '#2d2b1b',
            border: '1px solid #ffaa00',
            borderRadius: '8px',
            padding: '1rem',
            margin: '1rem 0'
          }}>
            <p style={{ color: '#ffcc66', margin: '0 0 0.5rem 0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', textAlign: 'center' }}>
              <span style={{ fontSize: '1.2rem' }}>⏳</span>
              سفارش شما ثبت شد و در انتظار تایید ادمین است.
            </p>
            <p style={{ color: '#bfbfbf', margin: 0, fontSize: '0.9rem', textAlign: 'center' }}>
              پس از تایید ادمین، سفارش شما آماده خواهد شد.
            </p>
          </div>
        </div>
      ) : (
        <p>سفارشی یافت نشد.</p>
      )}
      <div className="divider" />
      <Link to={returnUrl}>بازگشت به منو</Link>
    </div>
  )
}


