import { useState, useEffect } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { formatCurrency } from '../data/menu.js'

const PAYMENT_URL = import.meta.env.VITE_PAYMENT_URL || '#'

export default function Checkout() {
  const { items, totals, setQty, removeItem, clear } = useCart()
  const [searchParams] = useSearchParams()
  const [customer, setCustomer] = useState({ name: '', phone: '', table: '' })
  const [method, setMethod] = useState('online') // 'online' | 'cash'
  const [showErrors, setShowErrors] = useState(false)
  const [isTableFromQR, setIsTableFromQR] = useState(false)
  // Animated placeholders state
  const [animIndex, setAnimIndex] = useState(0) // 0 or 1
  const [nameFocused, setNameFocused] = useState(false)
  const [phoneFocused, setPhoneFocused] = useState(false)
  const [fadePhase, setFadePhase] = useState(false)
  const navigate = useNavigate()

  // Check for table parameter in URL
  useEffect(() => {
    const tableFromURL = searchParams.get('table')
    if (tableFromURL && ['1', '2', '3', '4', '5'].includes(tableFromURL)) {
      setCustomer(prev => ({ ...prev, table: tableFromURL }))
      setIsTableFromQR(true)
    }
  }, [searchParams])

  const hasCart = items.length > 0
  const validPhone = /^(0\d{10}|9\d{9})$/.test(customer.phone)
  const infoDone = Boolean(customer.name && validPhone && customer.table)
  const canPay = hasCart && infoDone

  // Swap animated placeholders until the user selects a field
  useEffect(() => {
    const interval = setInterval(() => {
      // Start fade-out
      setFadePhase(true)
      // After fade-out, swap and fade-in
      const t = setTimeout(() => {
        setAnimIndex((v) => (v === 0 ? 1 : 0))
        setFadePhase(false)
      }, 300)
      return () => clearTimeout(t)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  const startPayment = () => {
    if (!hasCart) return
    if (!infoDone) {
      setShowErrors(true)
      return
    }
    
    // Create order data with unique ID
    const orderId = Date.now()
    const orderData = { 
      id: orderId,
      items, 
      totals, 
      customer, 
      method,
      timestamp: new Date().toISOString(), // Store as ISO string for better parsing
      displayTimestamp: new Date().toLocaleString('fa-IR'), // For display purposes
      status: 'pending'
    }
    
    // Save to main app localStorage
    localStorage.setItem('last-order', JSON.stringify(orderData))
    
    // Save to admin orders (single source of truth)
    const existingOrders = JSON.parse(localStorage.getItem('admin-orders') || '[]')
    const updatedOrders = [orderData, ...existingOrders]
    localStorage.setItem('admin-orders', JSON.stringify(updatedOrders))
    
    clear()
    if (method === 'online' && PAYMENT_URL && PAYMENT_URL !== '#') {
      window.location.href = PAYMENT_URL
    } else if (method === 'cash') {
      // For cash payments, go to pending page
      const tableParam = isTableFromQR ? `?table=${customer.table}` : ''
      navigate(`/pending${tableParam}`)
    } else {
      // For online payments without URL, go to success
      const tableParam = isTableFromQR ? `?table=${customer.table}` : ''
      navigate(`/success${tableParam}`)
    }
  }

  return (
    <div>
      <div className="grid checkout-grid" style={{gridTemplateColumns:'2fr 1fr'}}>
        <div className="card">
          {hasCart ? (
            items.map((it) => (
              <div key={it.id} style={{display:'grid',gridTemplateColumns:'72px 1fr auto auto',gap:'0.75rem',alignItems:'center',marginBottom:'0.75rem'}}>
                <img loading="lazy" src={it.image} alt={it.name} style={{width:72, height:72, objectFit:'cover', borderRadius:8}} />
                <div>
                  <div style={{fontWeight:600}}>{it.name}</div>
                  <div style={{color:'#bfbfbf', fontSize:'0.9rem'}}>{formatCurrency(it.price)}</div>
                </div>
                <div style={{display:'flex', alignItems:'center', gap:'0.25rem'}}>
                  <button 
                    onClick={() => setQty(it.id, Math.max(1, it.qty - 1))}
                    style={{
                      background: '#fff',
                      color: '#000',
                      border: '1px solid #fff',
                      borderRadius: '50%',
                      width: '24px',
                      height: '24px',
                      minWidth: '24px',
                      minHeight: '24px',
                      padding: '0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '14px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      outline: 'none'
                    }}
                    onMouseOver={(e) => {
                      e.target.style.background = '#f0f0f0'
                    }}
                    onMouseOut={(e) => {
                      e.target.style.background = '#fff'
                    }}
                  >
                    −
                  </button>
                  <span style={{
                    background: '#fff',
                    color: '#000',
                    padding: '0.25rem 0.5rem',
                    borderRadius: '50%',
                    fontSize: '0.8rem',
                    fontWeight: 'bold',
                    minWidth: '24px',
                    textAlign: 'center'
                  }}>
                    {it.qty}
                  </span>
                  <button 
                    onClick={() => setQty(it.id, it.qty + 1)}
                    style={{
                      background: '#fff',
                      color: '#000',
                      border: '1px solid #fff',
                      borderRadius: '50%',
                      width: '24px',
                      height: '24px',
                      minWidth: '24px',
                      minHeight: '24px',
                      padding: '0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '14px',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      outline: 'none'
                    }}
                    onMouseOver={(e) => {
                      e.target.style.background = '#f0f0f0'
                    }}
                    onMouseOut={(e) => {
                      e.target.style.background = '#fff'
                    }}
                  >
                    +
                  </button>
                </div>
                <div style={{textAlign:'right'}}>{formatCurrency(it.qty * it.price)}</div>
                <button onClick={()=>removeItem(it.id)} style={{gridColumn:'1 / -1'}}>حذف</button>
                <div className="divider" style={{gridColumn:'1 / -1'}} />
              </div>
            ))
          ) : (
            <p>
              سبد خرید خالی است <Link to="/">بازگشت به منو</Link>
            </p>
          )}
        </div>
        <div className="card">
          <h3 style={{marginTop:0}}>جزئیات سفارش</h3>
          <div className="divider" />
          <div style={{display:'grid',gap:'0.5rem'}}>
            <div className="animated-placeholder-wrap">
              <input
                placeholder=""
                value={customer.name}
                onChange={(e)=>setCustomer(c=>({...c, name:e.target.value}))}
                onFocus={()=>setNameFocused(true)}
                onBlur={()=>setNameFocused(false)}
                style={{ textAlign:'left', width:'100%' }}
              />
              {(!nameFocused && !customer.name) && (
                <span className={`animated-placeholder ${fadePhase ? 'hidden' : ''}`}>
                  {animIndex === 0 ? 'نام' : 'محمد سندگل'}
                </span>
              )}
            </div>
            {showErrors && !customer.name && (
              <small style={{color:'#bfbfbf'}}>ابتدا نام خود را وارد کنید</small>
            )}
            <div className="animated-placeholder-wrap">
              <input
                placeholder=""
                inputMode="numeric"
                type="tel"
                value={customer.phone}
                onChange={(e)=>{
                  const digits = e.target.value.replace(/\D/g,'')
                  setCustomer(c=>({...c, phone: digits}))
                }}
                onFocus={()=>setPhoneFocused(true)}
                onBlur={()=>setPhoneFocused(false)}
                style={{ textAlign:'left', width:'100%' }}
              />
              {(!phoneFocused && !customer.phone) && (
                <span className={`animated-placeholder ${fadePhase ? 'hidden' : ''}`}>
                  {animIndex === 0 ? 'شماره تماس' : '09398950696'}
                </span>
              )}
            </div>
            {showErrors && !validPhone && (
              <small style={{color:'#bfbfbf'}}>شماره تماس نامعتبر است</small>
            )}
            {isTableFromQR ? (
              <div style={{
                background: '#0d0d0d', 
                color: 'var(--fg)', 
                border: '1px solid var(--border)', 
                padding: '0.6rem 0.8rem', 
                borderRadius: '6px',
                display: 'none'
              }}>
                {/* میز به صورت مخفی انتخاب شده */}
              </div>
            ) : (
              <>
                <div style={{display:'flex', alignItems:'center', gap:'0.5rem', flexWrap:'wrap'}}>
                  <span style={{color:'#bfbfbf', fontSize:'0.9rem'}}>انتخاب میز:</span>
                  <div style={{display:'flex', alignItems:'center', gap:'0.5rem', flexWrap:'wrap'}}>
                    {[1, 2, 3, 4, 5].map(tableNum => (
                      <button
                        key={tableNum}
                        onClick={() => setCustomer(c => ({ ...c, table: tableNum.toString() }))}
                        style={{
                          background: customer.table === tableNum.toString() ? '#fff' : '#111',
                          color: customer.table === tableNum.toString() ? '#000' : '#fff',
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
                          if (customer.table !== tableNum.toString()) {
                            e.target.style.background = '#f0f0f0'
                            e.target.style.color = '#000'
                          }
                        }}
                        onMouseOut={(e) => {
                          if (customer.table !== tableNum.toString()) {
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
                {showErrors && !customer.table && (
                  <small style={{color:'#bfbfbf'}}>لطفاً میز خود را انتخاب کنید</small>
                )}
              </>
            )}
          </div>
          <div className="divider" />
          <div className="pay-tabs">
            <button className={`tab ${method==='online'?'active':''}`} onClick={()=>setMethod('online')}>پرداخت آنلاین</button>
            <button className={`tab ${method==='cash'?'active':''}`} onClick={()=>setMethod('cash')}>پرداخت نقدی در محل</button>
          </div>
          <div className="divider" />
          <div style={{display:'grid', gap:'0.4rem'}}>
            <div style={{display:'flex', justifyContent:'space-between', fontWeight:700}} className="total-amount">
              <span>مبلغ کل</span>
              <span>{formatCurrency(totals.total)}</span>
            </div>
          </div>
          <div className="divider" />
          <button disabled={!hasCart} onClick={startPayment} style={{width:'100%'}}>
            {method==='online' ? 'ادامه به درگاه پرداخت' : 'ثبت سفارش (نقدی)'}
          </button>
        </div>
      </div>
    </div>
  )
}


