import React, { useEffect, useState } from 'react'
import './index.css'
import Header from './components/Header'
import Inventory from './components/Inventory'
import Billing from './components/Billing'
import Orders from './components/Orders'
import QuickAdd from './components/QuickAdd'
import { Toaster } from 'react-hot-toast'

const STORAGE_KEYS = {
  INVENTORY: 'binacafe_inventory_v1',
  ORDERS: 'binacafe_orders_v1',
  QUICK: 'binacafe_quick_v1'
}

function App() {
  const [tab, setTab] = useState('inventory')
  const [inventory, setInventory] = useState([])
  const [orders, setOrders] = useState([])
  const [quickList, setQuickList] = useState([])

  useEffect(() => {
    const inv = JSON.parse(localStorage.getItem(STORAGE_KEYS.INVENTORY) || 'null')
    const ord = JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || 'null')
    const ql = JSON.parse(localStorage.getItem(STORAGE_KEYS.QUICK) || 'null')
    if (inv) setInventory(inv)
    if (ord) setOrders(ord)
    if (ql) setQuickList(ql)
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.INVENTORY, JSON.stringify(inventory))
  }, [inventory])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders))
  }, [orders])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.QUICK, JSON.stringify(quickList))
  }, [quickList])

  const addItem = (item) => {
    setInventory((s) => [...s, { ...item, id: Date.now().toString(), sold: 0, ordered: 0 }])
  }

  const updateItem = (id, patch) => {
    setInventory((s) => s.map((it) => (it.id === id ? { ...it, ...patch } : it)))
  }

  const removeItem = (id) => {
    setInventory((s) => s.filter((it) => it.id !== id))
  }

  const saveOrder = (order) => {
    // update inventory counts
    const inv = [...inventory]
    order.items.forEach((oi) => {
      const idx = inv.findIndex((i) => i.id === oi.id)
      if (idx >= 0) {
        inv[idx].sold = (inv[idx].sold || 0) + oi.qty
        inv[idx].quantity = Math.max(0, (inv[idx].quantity || 0) - oi.qty)
      }
    })
    setInventory(inv)
    setOrders((s) => [{ ...order, id: Date.now().toString() }, ...s])
  }

  const addQuick = (q) => setQuickList((s) => [{ ...q, id: Date.now().toString() }, ...s])

  return (
    <div className="app-container">
      <Toaster/>
      <Header tab={tab} setTab={setTab} counts={{ inventory: inventory.length, orders: orders.length }} />
      
      <div className="mt-6">
        {tab === 'inventory' && (
          <Inventory inventory={inventory} addItem={addItem} updateItem={updateItem} removeItem={removeItem} />
        )}
        {tab === 'billing' && (
          <Billing inventory={inventory} quickList={quickList} saveOrder={saveOrder} />
        )}
          {tab === 'orders' && <Orders orders={orders} inventory={inventory} />}
        {tab === 'quick' && <QuickAdd quickList={quickList} addQuick={addQuick} />}
      </div>
    </div>
  )
}

export default App
