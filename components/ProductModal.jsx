'use client'

import { useEffect, useState } from 'react'
import { imgFor, inr, oldPrice } from '../lib/data'


export default function ProductModal({ p, wished, onClose, onWish, onAdd }) {
  const [size, setSize] = useState(null)
  const [view, setView] = useState(0)
  useEffect(() => { setSize(null); setView(0) }, [p])
  const bg = v => `hsl(${p.hue} ${v ? 20 : 22}% ${v ? 82 : 90}%)`
  const nm = p ? p.name.split(' - ') : []
  return (
    <div className={'ov' + (p ? ' on' : '')} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="pop dpop">
        {p && (<>
          <button className="x" onClick={onClose} aria-label="Close">✕</button>
          <div>
            <div className="big" style={{ background: bg(view) }}>{(() => { const im = imgFor(p, !!view); return <img src={im.src} alt={p.name} style={im.style} /> })()}</div>
            <div className="thumbs">
              {[0, 1].map(v => { const t = imgFor(p, !!v); return (
                <button key={v} className={v === view ? 'sel' : ''} onClick={() => setView(v)} style={{ background: bg(v) }}><img src={t.src} alt="" style={t.style} /></button>
              ) })}
            </div>
          </div>
          <div>
            <small style={{ letterSpacing: 2, textTransform: 'uppercase', color: 'var(--mut)' }}>Little Looks</small>
            <h2>{p.name}</h2>
            <div className="price" style={{ fontSize: 20 }}>{inr(p.price)}{p.off ? <> <s style={{ color: 'var(--mut)', fontWeight: 400, fontSize: 15 }}>{inr(oldPrice(p))}</s></> : null}</div>
            <small style={{ color: 'var(--mut)' }}>SKU LL-{1000 + p.id} · {p.stock ? 'In stock' : 'Sold out'}</small>
            <h4 style={{ margin: '16px 0 4px', fontSize: 15 }}>Size (Age group)</h4>
            <div className="sz">{p.sizes.map(s => <button key={s} className={s === size ? 'sel' : ''} onClick={() => setSize(s)}>{s}</button>)}</div>
            <button className="pbtn" disabled={!p.stock} style={p.stock ? undefined : { opacity: 0.5 }} onClick={() => onAdd(p, size)}>{p.stock ? 'Add to cart' : 'Sold out'}</button>
            <button className="pbtn" style={{ marginTop: 8, background: 'none', color: 'var(--fg)', border: '1px solid var(--fg)' }} onClick={() => onWish(p.id)}>{wished ? '♥ In wishlist' : '♡ Add to wishlist'}</button>
            <details open><summary>Description</summary><p>A {p.gender === 'Girls' ? 'pretty' : 'smart'} {nm[0].toLowerCase()} in {(nm[1] || '').toLowerCase()}, made for comfortable all-day play and party-ready moments.</p></details>
            <details><summary>Fabric &amp; care</summary><p>Soft cotton blend with a smooth lining. Machine wash cold with similar colors, do not bleach, iron on low heat.</p></details>
            <details><summary>Delivery &amp; returns</summary><p>Free shipping on orders over ₹999. Delivery in 3–6 working days. Easy returns within 14 days.</p></details>
          </div>
        </>)}
      </div>
    </div>
  )
}
