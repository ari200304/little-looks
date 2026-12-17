'use client'

import { imgFor, inr, oldPrice } from '../lib/data'

export default function ProductCard({ p, wished, onWish, onOpen }) {
  const a = imgFor(p), b = imgFor(p, true)
  return (
    <div className="card">
      <div className="img" onClick={() => onOpen(p)} style={{ background: `hsl(${p.hue} 22% 90%)` }}>
        <span className="a"><img src={a.src} alt={p.name} loading="lazy" style={a.style} /></span>
        <span className="b" style={{ background: `hsl(${p.hue} 20% 82%)` }}><img src={b.src} alt="" loading="lazy" style={b.style} /></span>
        {!p.stock ? <span className="sold">Sold out</span> : p.off ? <span className="sold">-{p.off}%</span> : null}
        <button className="wl" aria-label="Wishlist" onClick={e => { e.stopPropagation(); onWish(p.id) }}>{wished ? '♥' : '♡'}</button>
        {p.stock && <button className="qa pbtn" onClick={e => { e.stopPropagation(); onOpen(p) }}>Quick add</button>}
      </div>
      <small>Little Looks</small>
      <h3 onClick={() => onOpen(p)}>{p.name}</h3>
      <div className="price">{inr(p.price)}{p.off ? <> <s style={{ color: 'var(--mut)', fontWeight: 400, fontSize: 13 }}>{inr(oldPrice(p))}</s></> : null}</div>
    </div>
  )
}
