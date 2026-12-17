'use client'

const link = (go, ...args) => e => { e.preventDefault(); go(...args) }

export function Cats({ go }) {
  const tiles = [['👗', 'Dresses'], ['👚', 'Tops'], ['🧥', 'Sets & Suits'], ['🩳', 'Bottoms'], ['🧸', 'Jumpsuits'], ['🌙', 'Nightwear']]
  return (
    <div className="cats">
      {tiles.map(([e, n]) => <a key={n} href="#" onClick={link(go, 'Shop by Category', n)}><b>{e}</b>{n}</a>)}
    </div>
  )
}

export function Looks({ go }) {
  return (
    <section>
      <div className="sh"><div><small>Style inspiration</small><h2>Shop the Looks</h2></div><a href="#" onClick={link(go, 'New Arrival')}>Shop now</a></div>
      <div className="looks wide">
        <img src="/images/kids-looks.jpg" alt="Eight kids in colorful everyday outfits standing in a row" loading="lazy" />
        <div className="lt"><small>Style inspiration</small><h3>Looks for Every Little Personality</h3>
          <p>Playful prints, cozy knits and bright everyday outfits that let kids be themselves, from school days to weekends.</p>
          <a href="#" onClick={link(go, 'New Arrival')}>Shop new looks</a></div>
      </div>
    </section>
  )
}

export function PartyWear({ go }) {
  return (
    <section>
      <div className="sh"><div><small>Occasion wear</small><h2>Party Wear</h2></div><a href="#" onClick={link(go, 'Shop by Occasion', 'Holiday')}>Shop now</a></div>
      <div className="looks">
        <img src="/images/party-outfits.jpg" alt="Four kids in coordinated party outfits walking through a flower-decorated aisle" loading="lazy" />
        <div className="lt"><small>Occasion wear</small><h3>Dressed for Every Celebration</h3>
          <p>Tulle party dresses, pastel suits and matching sets for birthdays, weddings and festive days.</p>
          <a href="#" onClick={link(go, 'Shop by Occasion', 'Holiday')}>Shop party looks</a></div>
      </div>
    </section>
  )
}

export function Essentials({ go }) {
  return (
    <section>
      <div className="sh"><div><small>Everyday wear</small><h2>Wardrobe Essentials</h2></div><a href="#" onClick={link(go, 'Shop by Category', 'Tops')}>Shop now</a></div>
      <div className="looks rev">
        <div className="lt"><small>Mix &amp; match</small><h3>Layers, Knits and Little Extras</h3>
          <p>Cozy sweaters, pleated skirts, puffer coats and bright bottoms to mix and match all season long.</p>
          <a href="#" onClick={link(go, 'Shop by Category', 'Tops')}>Shop essentials</a></div>
        <img src="/images/wardrobe-essentials.jpg" alt="Flat lay of kids sweaters, skirts, trousers, a dress, a coat and shoes" loading="lazy" />
      </div>
    </section>
  )
}

export function Bestsellers({ go, children }) {
  return (
    <section>
      <div className="sh"><div><small>Most loved</small><h2>Bestsellers</h2></div><a href="#" onClick={link(go, 'Best')}>View all</a></div>
      <div className="grid">{children}</div>
    </section>
  )
}

export function Trust() {
  const items = [['Complimentary delivery', 'On orders over ₹999'], ['Easy returns', 'Free returns within 14 days'], ['WhatsApp support', 'We’re here to help'], ['Secure checkout', 'Pay safely with trusted methods']]
  return <div className="trust">{items.map(([t, d]) => <div key={t}><b>{t}</b>{d}</div>)}</div>
}
