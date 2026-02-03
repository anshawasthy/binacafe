import React from 'react'

const NavButton = ({ active, onClick, children }) => (
  <button
    onClick={onClick}
    className={`px-3 py-2 rounded-md font-medium transition ${active ? 'bg-cream text-coffee-900' : 'text-cream/90 hover:bg-cream/10'}`}>
    {children}
  </button>
)

export default function Header({ tab, setTab, counts = {} }) {
  return (
    <header className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="brand flex items-center gap-3">
          <div className="rounded-full bg-cream/90 text-coffee-800 w-10 h-10 flex items-center justify-center">☕</div>
          <div>
            <div>BinaCafe</div>
            <div className="muted">Inventory & Billing</div>
          </div>
        </div>
      </div>

      <nav className="flex items-center gap-2">
        <NavButton active={tab === 'inventory'} onClick={() => setTab('inventory')}>
          Inventory ({counts.inventory || 0})
        </NavButton>
        <NavButton active={tab === 'billing'} onClick={() => setTab('billing')}>
          Billing
        </NavButton>
        <NavButton active={tab === 'orders'} onClick={() => setTab('orders')}>
          Orders ({counts.orders || 0})
        </NavButton>
        <NavButton active={tab === 'quick'} onClick={() => setTab('quick')}>
          Quick Add
        </NavButton>
      </nav>
    </header>
  )
}
