'use client'

import { PRODUCTS, inr } from '../lib/data'

export default function CartDrawer({ open, onClose, cart, remove }) {
  const total = cart.reduce((a, c) => a + PRODUCTS[c.id].price, 0)
  return (
    <div className={'drawer' + (open ? ' on' : '')}>
      <button className="x" onClick={onClose} aria-label="Close cart">✕</button>
      <h3 style={{ marginTop: 0 }}>Your cart ({cart.length})</h3>
      {cart.length ? (<>
        {cart.map((c, i) => (
          <div className="ci" key={i}>
            <span>{PRODUCTS[c.id].name}<br /><small>{c.size}</small></span>
            <span>{inr(PRODUCTS[c.id].price)}<br /><button onClick={() => remove(i)} style={{ border: 0, background: 'none', color: 'var(--acc)' }}>Remove</button></span>
          </div>
        ))}
        <p><b>Total: {inr(total)}</b></p>
        <button className="pbtn">Checkout</button>
      </>) : <p className="empty">Your cart is empty.</p>}
    </div>
  )
}
