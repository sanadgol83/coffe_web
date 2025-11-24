// Data synchronization utilities for admin panel

export const syncCustomersFromOrders = () => {
  const orders = JSON.parse(localStorage.getItem('admin-orders') || '[]')
  const existingCustomers = JSON.parse(localStorage.getItem('admin-customers') || '[]')
  
  // Create a map for faster lookup
  const customerMap = new Map()
  
  // Initialize with existing customers (reset their stats but keep firstOrder)
  existingCustomers.forEach(customer => {
    const key = `${customer.name}-${customer.phone}`
    customerMap.set(key, {
      ...customer,
      totalOrders: 0,
      totalSpent: 0
      // Keep the original firstOrder from existing customer
    })
  })
  
  // Process all orders (sorted by timestamp to get correct first/last order)
  const sortedOrders = orders.sort((a, b) => {
    // Handle different timestamp formats
    const dateA = new Date(a.timestamp)
    const dateB = new Date(b.timestamp)
    return dateA - dateB
  })
  
  sortedOrders.forEach(order => {
    if (order.customer && order.customer.name && order.customer.phone) {
      const key = `${order.customer.name}-${order.customer.phone}`
      
      if (customerMap.has(key)) {
        // Update existing customer
        const customer = customerMap.get(key)
        
        // Update lastOrder only for completed orders
        if (order.status === 'completed') {
          customer.lastOrder = order.timestamp
          customer.totalOrders += 1
          customer.totalSpent += order.totals.total
          
          // Set firstOrder only if it's not set yet
          if (!customer.firstOrder) {
            customer.firstOrder = order.timestamp
          }
        }
      } else {
        // Add new customer - firstOrder will be set to the chronologically first completed order
        // Since orders are sorted by timestamp, this will be the earliest completed order
        customerMap.set(key, {
          id: Date.now() + Math.random(),
          name: order.customer.name,
          phone: order.customer.phone,
          firstOrder: order.status === 'completed' ? order.timestamp : null,
          lastOrder: order.status === 'completed' ? order.timestamp : null,
          totalOrders: order.status === 'completed' ? 1 : 0,
          totalSpent: order.status === 'completed' ? order.totals.total : 0
        })
      }
    }
  })
  
  // Convert map back to array
  const updatedCustomers = Array.from(customerMap.values())
  
  // Save to localStorage
  localStorage.setItem('admin-customers', JSON.stringify(updatedCustomers))
  
  return updatedCustomers
}

export const syncPaymentsFromOrders = () => {
  const orders = JSON.parse(localStorage.getItem('admin-orders') || '[]')
  const existingPayments = JSON.parse(localStorage.getItem('admin-payments') || '[]')
  
  // Create a map for faster lookup
  const paymentMap = new Map()
  
  // Initialize with existing payments
  existingPayments.forEach(payment => {
    paymentMap.set(payment.orderId, payment)
  })
  
  // Process all orders (sorted by timestamp - newest first)
  const sortedOrders = orders.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
  
  sortedOrders.forEach(order => {
    if (order.customer && order.customer.name) {
      // Check if payment already exists
      if (!paymentMap.has(order.id)) {
        paymentMap.set(order.id, {
          id: Date.now() + Math.random(),
          orderId: order.id,
          customerName: order.customer.name,
          customerPhone: order.customer.phone,
          amount: order.totals.total,
          method: order.method,
          status: order.status,
          timestamp: order.timestamp,
          table: order.customer.table
        })
      }
    }
  })
  
  // Convert map back to array and sort by timestamp (newest first)
  const updatedPayments = Array.from(paymentMap.values())
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
  
  // Save to localStorage
  localStorage.setItem('admin-payments', JSON.stringify(updatedPayments))
  
  return updatedPayments
}

export const updateOrderStatus = (orderId, newStatus) => {
  const orders = JSON.parse(localStorage.getItem('admin-orders') || '[]')
  const updatedOrders = orders.map(order => 
    order.id === orderId ? { ...order, status: newStatus } : order
  )
  localStorage.setItem('admin-orders', JSON.stringify(updatedOrders))
  
  // Update payments as well
  const payments = JSON.parse(localStorage.getItem('admin-payments') || '[]')
  const updatedPayments = payments.map(payment => 
    payment.orderId === orderId ? { ...payment, status: newStatus } : payment
  )
  localStorage.setItem('admin-payments', JSON.stringify(updatedPayments))
  
  // Sync customers after status update
  syncCustomersFromOrders()
  
  return { updatedOrders, updatedPayments }
}

export const getRevenueData = () => {
  const orders = JSON.parse(localStorage.getItem('admin-orders') || '[]')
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
