'use client'

import { useEffect, useMemo, useState } from 'react'
import { PRODUCTS, matchNav } from '../lib/data'
import Header from './Header'
import Hero from './Hero'
import Filters from './Filters'
import ProductCard from './ProductCard'
import ProductModal from './ProductModal'
import CartDrawer from './CartDrawer'
import { Cats, Looks, PartyWear, Essentials, Bestsellers, Trust } from './Sections'
import Footer from './Footer'

const SORTS = {
  feat: (a, b) => a.id - b.id,
  best: (a, b) => b.sales - a.sales,
  az: (a, b) => a.name.localeCompare(b.name),
  za: (a, b) => b.name.localeCompare(a.name),
  pl: (a, b) => a.price - b.price,
  ph: (a, b) => b.price - a.price,
  old: (a, b) => a.date - b.date,
  new: (a, b) => b.date - a.date,
}
const NO_FILTERS = { stock: true, gender: [], sizes: [], min: '', max: '' }

export default function App() {
  const [f, setF] = useState(NO_FILTERS)
  const [sort, setSort] = useState('feat')
  const [q, setQ] = useState('')
  const [nav, setNav] = useState(null)
  const [shown, setShown] = useState(12)
  const [wish, setWish] = useState([])
  const [cart, setCart] = useState([])
  const [dark, setDark] = useState(false)
  const [open, setOpen] = useState(null)
  const [cartOpen, setCartOpen] = useState(false)
  const [side, setSide] = useState(false)
  const [menu, setMenu] = useState(false)
  const [search, setSearch] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [toast, setToast] = useState('')
  const [ready, setReady] = useState(false)

  const say = m => { setToast(m); clearTimeout(window.__toast); window.__toast = setTimeout(() => setToast(''), 1800) }

  // load saved wishlist, cart and theme in the browser
  useEffect(() => {
    try {
      setWish(JSON.parse(localStorage.getItem('wl') || '[]'))
      setCart(JSON.parse(localStorage.getItem('ct') || '[]'))
      const t = localStorage.getItem('theme')
      setDark(t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches)
    } catch (e) {}
    setReady(true)
  }, [])
  useEffect(() => {
    if (!ready) return
    try { localStorage.setItem('wl', JSON.stringify(wish)); localStorage.setItem('ct', JSON.stringify(cart)) } catch (e) {}
  }, [wish, cart, ready])
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    if (ready) try { localStorage.setItem('theme', dark ? 'dark' : 'light') } catch (e) {}
  }, [dark, ready])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  // reveal sections as they scroll into view
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: 0.12 })
    document.querySelectorAll('.sh,.cats a,.trust>div,.fg>div,.looks').forEach(el => { el.classList.add('rv'); io.observe(el) })
    return () => io.disconnect()
  }, [])

  const go = (g, v = '') => {
    setMenu(false)
    if (g === 'Home') {
      setNav(null); setSort('feat'); setF(NO_FILTERS); setQ(''); setShown(12)
      window.scrollTo({ top: 0, behavior: 'smooth' }); return
    }
    if (g === 'New Arrival') setSort('new')
    if (g === 'Best') setSort('best')
    setNav({ g, v, label: g === 'Best' ? 'Bestsellers' : v || g })
    setShown(12)
    setTimeout(() => document.getElementById('grid')?.scrollIntoView({ behavior: 'smooth' }), 50)
  }
  const toggleWish = id => setWish(w => (w.includes(id) ? w.filter(x => x !== id) : [...w, id]))
  const addToCart = (p, size) => {
    if (!size) return say('Please choose a size')
    setCart(c => [...c, { id: p.id, size }]); setOpen(null); say('Added to cart')
  }

  const list = useMemo(() => {
    const mn = +f.min || 0, mx = +f.max || 1e9, qq = q.toLowerCase()
    return PRODUCTS.filter(p =>
      (!f.stock || p.stock) && matchNav(nav, p, wish) &&
      (!f.gender.length || f.gender.includes(p.gender)) &&
      (!f.sizes.length || p.sizes.some(s => f.sizes.includes(s))) &&
      p.price >= mn && p.price <= mx && p.name.toLowerCase().includes(qq)
    ).sort(SORTS[sort])
  }, [f, nav, wish, q, sort])
  const best = useMemo(() => PRODUCTS.filter(p => p.stock).sort((a, b) => b.sales - a.sales).slice(0, 4), [])
  const card = p => <ProductCard key={p.id} p={p} wished={wish.includes(p.id)} onWish={toggleWish} onOpen={setOpen} />

  return (
    <>
      <Header scrolled={scrolled} menuOpen={menu} setMenuOpen={setMenu} searchOpen={search} setSearchOpen={setSearch}
        q={q} setQ={setQ} dark={dark} toggleTheme={() => setDark(!dark)} wishCount={wish.length} cartCount={cart.length}
        go={go} onWish={() => { setNav({ g: 'Wishlist', v: '', label: 'Wishlist' }); setShown(12) }} onCart={() => setCartOpen(true)} />
      <main>
        <Hero go={go} />
        <div className="crumb">
          <a href="#" onClick={e => { e.preventDefault(); go('Home') }}>Home</a> / <a href="#" onClick={e => { e.preventDefault(); go('Home') }}>Shop</a> / {nav ? nav.label : 'New Arrivals Club'}
        </div>
        <div className="ban"><div><h1>Big Style Fashion</h1><p>New Arrivals Club · party dresses, cute sets and everyday looks for kids</p></div></div>
        <div className="tools">
          <b>{list.length} products</b>
          <div>
            <button className="fbtn" onClick={() => setSide(true)}>Filter</button>{' '}
            <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort by">
              <option value="feat">Featured</option><option value="best">Best selling</option>
              <option value="az">Alphabetically, A-Z</option><option value="za">Alphabetically, Z-A</option>
              <option value="pl">Price, low to high</option><option value="ph">Price, high to low</option>
              <option value="old">Date, old to new</option><option value="new">Date, new to old</option>
            </select>
          </div>
        </div>
        {side && <div style={{ position: 'fixed', inset: 0, zIndex: 44 }} onClick={() => setSide(false)} />}
        <div className="lay">
          <Filters f={f} setF={setF} open={side} onClose={() => setSide(false)} />
          <section>
            <div className="tags">
              {nav && <button className="tag" onClick={() => setNav(null)}>{nav.label} ✕</button>}
              {f.gender.map(x => <button key={x} className="tag" onClick={() => setF({ ...f, gender: f.gender.filter(y => y !== x) })}>{x} ✕</button>)}
              {f.sizes.map(x => <button key={x} className="tag" onClick={() => setF({ ...f, sizes: f.sizes.filter(y => y !== x) })}>{x} ✕</button>)}
            </div>
            <div className="grid" id="grid">
              {list.length ? list.slice(0, shown).map(card) : <div className="empty">No products match your filters.</div>}
            </div>
            {list.length > shown && <button className="more" onClick={() => setShown(shown + 12)}>Load more</button>}
          </section>
        </div>
        <Cats go={go} />
        <Looks go={go} />
        <PartyWear go={go} />
        <Essentials go={go} />
        <Bestsellers go={go}>{best.map(card)}</Bestsellers>
        <Trust />
      </main>
      <Footer say={say} />
      <ProductModal p={open} wished={open ? wish.includes(open.id) : false} onClose={() => setOpen(null)} onWish={toggleWish} onAdd={addToCart} />
      {cartOpen && <div style={{ position: 'fixed', inset: 0, zIndex: 49 }} onClick={() => setCartOpen(false)} />}
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} remove={i => setCart(c => c.filter((_, n) => n !== i))} />
      <div className="toast" style={{ display: toast ? 'block' : 'none' }}>{toast}</div>
    </>
  )
}
