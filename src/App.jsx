import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import Logo from './components/Logo.jsx'
import { CartProvider } from './context/CartContext.jsx'
import Menu from './pages/Menu.jsx'
import Checkout from './pages/Checkout.jsx'
import Success from './pages/Success.jsx'
import Cancel from './pages/Cancel.jsx'
import Failure from './pages/Failure.jsx'
import Pending from './pages/Pending.jsx'
import AdminLogin from './pages/AdminLogin.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import AdminRevenue from './pages/AdminRevenue.jsx'
import AdminCustomers from './pages/AdminCustomers.jsx'
import AdminPayments from './pages/AdminPayments.jsx'
import './App.css'

function Header() {
  const { pathname, search } = useLocation()
  const onMenu = pathname === '/'
  const onCheckout = pathname === '/checkout'
  const isAdmin = pathname.startsWith('/admin')
  
  if (isAdmin) return null // Hide header for admin pages
  
  return (
    <header className="container" style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'1rem 1rem'}}>
      <Link to="/" className="brand" style={{fontWeight:700, textDecoration:'none', color:'inherit'}}>
        <Logo />
      </Link>
      <nav style={{display:'flex',gap:'1rem'}}>
        {onCheckout && <Link to={`/${search}`}>منو</Link>}
        {onMenu && <Link to={`/checkout${search}`}>سبد خرید</Link>}
      </nav>
    </header>
  )
}

function Footer() {
  const { pathname } = useLocation()
  const isAdmin = pathname.startsWith('/admin')
  
  if (isAdmin) return null // Hide footer for admin pages
  
  return (
    <footer className="container" style={{padding:'2rem 1rem'}}>
      <div style={{display:'flex', alignItems:'center', justifyContent:'center', gap:'1rem'}}>
        <a
          href="tel:+989398950696"
          aria-label="تماس تلفنی"
          title="تماس تلفنی"
          style={{display:'inline-flex', alignItems:'center', justifyContent:'center', width:40, height:40, border:'1px solid var(--border)', borderRadius:999}}
        >
          {/* Phone icon */}
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{color:'var(--fg)'}}>
            <path d="M22 16.92v2a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h2a2 2 0 0 1 2 1.72c.12.9.32 1.77.59 2.61a2 2 0 0 1-.45 2.11L7.1 9.91a16 16 0 0 0 6 6l1.47-1.08a2 2 0 0 1 2.11-.45c.84.27 1.71.47 2.61.59A2 2 0 0 1 22 16.92z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
        <a
          href="https://instagram.com/sanadgol_83"
          target="_blank"
          rel="noreferrer noopener"
          aria-label="اینستاگرام"
          title="اینستاگرام"
          style={{display:'inline-flex', alignItems:'center', justifyContent:'center', width:40, height:40, border:'1px solid var(--border)', borderRadius:999}}
        >
          {/* Instagram icon */}
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{color:'var(--fg)'}}>
            <rect x="3" y="3" width="18" height="18" rx="4" ry="4" stroke="currentColor" strokeWidth="1.6"/>
            <path d="M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" stroke="currentColor" strokeWidth="1.6"/>
            <circle cx="17.5" cy="6.5" r="1.3" fill="currentColor"/>
          </svg>
        </a>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <div className="snow-bg">
          <div className="snow-layer l1" />
          <div className="snow-layer l2" />
          <div className="snow-layer l3" />
        </div>
        <div className="app-content">
          <Header />
          <main className="container">
            <Routes>
              <Route path="/" element={<Menu />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/success" element={<Success />} />
              <Route path="/cancel" element={<Cancel />} />
              <Route path="/failure" element={<Failure />} />
              <Route path="/pending" element={<Pending />} />
              <Route path="/admin" element={<AdminLogin />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/revenue" element={<AdminRevenue />} />
              <Route path="/admin/customers" element={<AdminCustomers />} />
              <Route path="/admin/payments" element={<AdminPayments />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </CartProvider>
    </BrowserRouter>
  )
}
