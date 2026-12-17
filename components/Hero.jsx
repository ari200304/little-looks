'use client'

import { useEffect, useState } from 'react'

const SLIDES = [
  { k: 'LITTLE LOOKS, BIG PERSONALITIES', h: 'Made for Little Adventures.', p: 'Comfy fits, playful styles, and everyday favorites made for little explorers with big personalities.', b: 'Shop Kids', g: ['New Arrival'] },
  { k: 'BIG FUN FOR LITTLE MINDS', h: 'Let Their Imagination Soar.', p: 'Discover playful favorites, creative toys, and thoughtful gifts that turn ordinary days into extraordinary adventures.', b: 'Shop Offers', g: ['Shop By Offers', 'EOSS'] },
]
const SPARKS = [
  { left: '22%', top: '28%' }, { left: '78%', top: '24%', animationDelay: '-.8s' },
  { left: '12%', top: '70%', animationDelay: '-1.6s', fontSize: 13 }, { left: '88%', top: '68%', animationDelay: '-2.2s', fontSize: 14 },
]

export default function Hero({ go }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI(x => (x + 1) % SLIDES.length), 4500)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="hero">
      {SLIDES.map((s, n) => (
        <div key={n} className={'sl' + (n === i ? ' on' : '')}>
          <small>{s.k}</small><h2>{s.h}</h2><p>{s.p}</p>
          <a href="#" onClick={e => { e.preventDefault(); go(...s.g) }}>{s.b}</a>
        </div>
      ))}
      {SPARKS.map((st, n) => <i key={n} className="spk" style={st}>✦</i>)}
      <i key={i} className="prog go" />
      <span className="ctr">0{i + 1} / 0{SLIDES.length}</span>
    </div>
  )
}
