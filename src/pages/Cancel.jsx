import { Link, useSearchParams } from 'react-router-dom'

export default function Cancel() {
  const [searchParams] = useSearchParams()
  
  // Check if user came from QR code (has table parameter)
  const tableFromURL = searchParams.get('table')
  const isFromQR = tableFromURL && ['1', '2', '3', '4', '5'].includes(tableFromURL)
  
  // Create return URL with table parameter if from QR code
  const returnUrl = isFromQR ? `/checkout?table=${tableFromURL}` : '/checkout'
  
  return (
    <div className="card">
      <h2 style={{marginTop:0}}>پرداخت ناموفق/لغو شد</h2>
      <p>اگر مبلغی کسر شده باشد به صورت خودکار بازگشت می‌خورد.</p>
      <div className="divider" />
      <Link to={returnUrl}>بازگشت به پرداخت</Link>
    </div>
  )
}


