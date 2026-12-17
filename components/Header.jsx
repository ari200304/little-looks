'use client'

import { MENU } from '../lib/data'

export default function Header({ scrolled, menuOpen, setMenuOpen, searchOpen, setSearchOpen, q, setQ, dark, toggleTheme, wishCount, cartCount, go, onWish, onCart }) {
  const click = (e, ...args) => { e.preventDefault(); go(...args) }
  return (
    <header className={scrolled ? 'sc' : ''}>
      <div className="bar">
        <button className="ib burger" aria-label="Menu" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        <a className="logo" href="#" onClick={e => click(e, 'Home')}>Little Looks</a>
        <nav className={menuOpen ? 'on' : ''}>
          {Object.entries(MENU).map(([k, v]) => v ? (
            <div className="nv" key={k}>
              <button>{k} ▾</button>
              <div className="dd">{v.map(x => <a key={x} href="#" onClick={e => click(e, k, x)}>{x}</a>)}</div>
            </div>
          ) : (
            <div className="nv" key={k}>
              <a href="#" className={k === 'Sale' ? 'sale' : ''} onClick={e => click(e, k)}>{k}</a>
            </div>
          ))}
        </nav>
        <div className="ic">
          <input id="sf" className={searchOpen ? 'on' : ''} placeholder="Search…" aria-label="Search" value={q} onChange={e => setQ(e.target.value)} />
          <button className="ib" aria-label="Search" onClick={() => setSearchOpen(!searchOpen)}>🔍</button>
          <button className="ib" aria-label="Toggle dark mode" onClick={toggleTheme}>{dark ? '☀️' : '🌙'}</button>
          <button className="ib" aria-label="Wishlist" onClick={onWish}>♡<span className="cnt">{wishCount}</span></button>
          <button className="ib" aria-label="Cart" onClick={onCart}>🛍<span className="cnt">{cartCount}</span></button>
        </div>
      </div>
    </header>
  )
}
