'use client'

import { PRODUCTS, SIZES } from '../lib/data'

export default function Filters({ f, setF, open, onClose }) {
  const pool = PRODUCTS.filter(p => !f.stock || p.stock)
  const tog = (key, val) => setF({ ...f, [key]: f[key].includes(val) ? f[key].filter(x => x !== val) : [...f[key], val] })
  return (
    <aside id="side" className={open ? 'on' : ''}>
      <h3 style={{ margin: 0 }}>Filters</h3>
      <h4>Stock</h4>
      <label><input type="checkbox" checked={f.stock} onChange={e => setF({ ...f, stock: e.target.checked })} /> In stock only</label>
      <h4>Gender</h4>
      {['Boys', 'Girls'].map(x => (
        <label key={x}><input type="checkbox" checked={f.gender.includes(x)} onChange={() => tog('gender', x)} /> {x} ({pool.filter(p => p.gender === x).length})</label>
      ))}
      <h4>Size (Age Group)</h4>
      {SIZES.map(x => (
        <label key={x}><input type="checkbox" checked={f.sizes.includes(x)} onChange={() => tog('sizes', x)} /> {x} ({pool.filter(p => p.sizes.includes(x)).length})</label>
      ))}
      <h4>Price</h4>
      <div className="pr">₹<input type="number" min="0" placeholder="0" value={f.min} onChange={e => setF({ ...f, min: e.target.value })} /> to ₹<input type="number" min="0" placeholder="3999" value={f.max} onChange={e => setF({ ...f, max: e.target.value })} /></div>
      <p>
        <button className="fbtn" style={{ display: 'inline-block' }} onClick={() => setF({ stock: true, gender: [], sizes: [], min: '', max: '' })}>Clear all</button>{' '}
        <button className="pbtn fbtn" style={{ display: 'inline-block', marginTop: 10 }} onClick={onClose}>Apply</button>
      </p>
    </aside>
  )
}
