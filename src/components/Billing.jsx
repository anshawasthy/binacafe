import React, { useMemo, useState } from 'react'

export default function Billing({ inventory = [], quickList = [], saveOrder }) {
  const [cart, setCart] = useState([])
  const [selectedId, setSelectedId] = useState('')
  const [qty, setQty] = useState(1)
  const [paymentType, setPaymentType] = useState('upi')
  const [cashGiven, setCashGiven] = useState('')

  const allItems = useMemo(() => [...inventory, ...quickList], [inventory, quickList])

  const addToCart = (item) => {
    const existing = cart.find((c) => c.id === item.id && c.name === item.name)
    if (existing) {
      setCart((s) => s.map((c) => (c === existing ? { ...c, qty: c.qty + Number(qty) } : c)))
    } else {
      setCart((s) => [...s, { id: item.id || Date.now().toString(), name: item.name, price: Number(item.price), qty: Number(qty) }])
    }
  }

  const total = cart.reduce((sum, it) => sum + it.price * it.qty, 0)

  const profit = cart.reduce((sum, it) => {
    const inv = inventory.find((i) => i.id === it.id)
    if (!inv) return sum
    return sum + (inv.price - (inv.cost || 0)) * it.qty
  }, 0)

  const checkout = () => {
    const change = paymentType === 'cash' ? Math.max(0, Number(cashGiven || 0) - total) : 0
    const order = { items: cart, total, paymentType, change, date: Date.now() }
    saveOrder(order)
    setCart([])
    setCashGiven('')
    alert('Order saved')
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Billing</h2>

      <div className="card">
        <div className="grid grid-cols-3 gap-2">
          <select value={selectedId} onChange={(e) => setSelectedId(e.target.value)} className="p-2 rounded bg-cream/6">
            <option value="">— select item —</option>
            {allItems.map((it) => (
              <option key={it.id + it.name} value={it.id + '::' + it.name}>{it.name} — ₹{it.price}</option>
            ))}
          </select>
          <input type="number" min="1" value={qty} onChange={(e) => setQty(e.target.value)} className="p-2 rounded bg-cream/6" />
          <button onClick={() => {
            if (!selectedId) return
            const [id, name] = selectedId.split('::')
            const item = allItems.find((a) => a.id === id) || { id, name, price: 0 }
            addToCart(item)
          }} className="px-4 py-2 bg-cream text-coffee-900 rounded">Add</button>
        </div>
      </div>

      <div className="card">
        <h3 className="font-medium">Cart</h3>
        {cart.length === 0 && <div className="muted">Cart empty</div>}
        <div className="space-y-2 mt-2">
          {cart.map((it, idx) => (
            <div key={idx} className="flex justify-between">
              <div>{it.name} x {it.qty}</div>
              <div>₹{(it.price * it.qty).toFixed(2)}</div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-between items-center">
          <div className="muted">Profit (estimate): ₹{profit.toFixed(2)}</div>
          <div className="font-semibold">Total: ₹{total.toFixed(2)}</div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 items-end">
          <div>
            <label className="muted block">Payment</label>
            <select value={paymentType} onChange={(e) => setPaymentType(e.target.value)} className="p-2 rounded bg-cream/6 w-full">
              <option value="upi">UPI</option>
              <option value="cash">Cash</option>
            </select>
          </div>
          {paymentType === 'cash' && (
            <div>
              <label className="muted block">Cash given</label>
              <input value={cashGiven} onChange={(e) => setCashGiven(e.target.value)} className="p-2 rounded bg-cream/6 w-full" />
            </div>
          )}
          <div className="text-right">
            {paymentType === 'cash' && <div className="muted">Change: ₹{Math.max(0, (Number(cashGiven || 0) - total)).toFixed(2)}</div>}
            <button disabled={cart.length === 0} onClick={checkout} className="mt-2 px-4 py-2 bg-cream text-coffee-900 rounded">Checkout</button>
          </div>
        </div>
      </div>
    </div>
  )
}
