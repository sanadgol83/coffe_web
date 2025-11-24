import { useMemo, useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { menuItems, categories, formatCurrency } from '../data/menu.js'
import { useCart } from '../context/CartContext.jsx'

export default function Menu() {
  const { addItem, items, setQty, removeItem } = useCart()
  const [searchParams] = useSearchParams()
  const [active, setActive] = useState('all')
  const [clickedItems, setClickedItems] = useState(new Set())
  const [currentTable, setCurrentTable] = useState(null)
  const filtered = useMemo(() => active === 'all' ? menuItems : menuItems.filter(m => m.category === active), [active])

  // Check for table parameter in URL
  useEffect(() => {
    const tableFromURL = searchParams.get('table')
    if (tableFromURL && ['1', '2', '3', '4', '5'].includes(tableFromURL)) {
      setCurrentTable(tableFromURL)
    }
  }, [searchParams])

  const handleAddItem = (item) => {
    addItem(item)
    setClickedItems(prev => new Set([...prev, item.id]))
    setTimeout(() => {
      setClickedItems(prev => {
        const newSet = new Set(prev)
        newSet.delete(item.id)
        return newSet
      })
    }, 1000)
  }

  const handleDecreaseItem = (item) => {
    const currentQty = getItemQuantity(item.id)
    if (currentQty > 1) {
      setQty(item.id, currentQty - 1)
    } else {
      removeItem(item.id)
    }
  }

  const getItemQuantity = (itemId) => {
    const item = items.find(i => i.id === itemId)
    return item ? item.qty : 0
  }

  return (
    <div>
      <div className="tabs" style={{marginBottom:'1rem'}}>
        {categories.map(c => (
          <button key={c.id} className={`tab ${active===c.id?'active':''}`} onClick={()=>setActive(c.id)}>{c.name}</button>
        ))}
      </div>
      <div className="grid grid-3">
        {filtered.map((item) => (
          <div className="card" key={item.id}>
            {item.image && (
              <div style={{margin:-16, marginBottom:12, overflow:'hidden', borderTopLeftRadius:12, borderTopRightRadius:12}}>
                <img loading="lazy" src={item.image} alt={item.name} style={{width:'100%', height:180, objectFit:'cover', display:'block'}} />
              </div>
            )}
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'baseline'}}>
              <h3 style={{margin:'0 0 0.5rem 0'}}>{item.name}</h3>
              <span style={{color:'#bfbfbf'}}>{formatCurrency(item.price)}</span>
            </div>
            <p style={{margin:'0 0 1rem 0', color:'#bfbfbf'}}>{item.description}</p>
            <div style={{display:'flex', alignItems:'center', gap:'0.5rem'}}>
              <button 
                className={clickedItems.has(item.id) ? 'add-btn-clicked' : ''}
                onClick={() => handleAddItem(item)}
                style={{
                  flex: 1,
                  background: clickedItems.has(item.id) ? '#fff' : '#111',
                  color: clickedItems.has(item.id) ? '#000' : '#fff',
                  transition: 'all 0.3s ease'
                }}
              >
                افزودن به سبد
              </button>
              {getItemQuantity(item.id) > 0 && (
                <div style={{display:'flex', alignItems:'center', gap:'0.25rem'}}>
                  <span className="quantity-badge" style={{
                    background: '#fff',
                    color: '#000',
                    padding: '0.25rem 0.5rem',
                    borderRadius: '50%',
                    fontSize: '0.8rem',
                    fontWeight: 'bold',
                    minWidth: '24px',
                    textAlign: 'center'
                  }}>
                    {getItemQuantity(item.id)}
                  </span>
                  <button 
                    onClick={() => handleDecreaseItem(item)}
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
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


