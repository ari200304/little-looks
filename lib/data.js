export const SIZES = ['2-3 Years','3-4 Years','4-5 Years','5-6 Years','6-7 Years','7-8 Years','8-9 Years','9-10 Years','10-11 Years','11-12 Years','13-14 Years']
export const OCC = ['Birthday','Holiday','Playdate','Stand out','Casual wear']
export const TRENDS = ['Floral fantasy','Resort Ready','Boss Girl','Girly pop','Sparkle n shine','Y2K retro','Elevated Essentials','Animal print']
export const MENU = {
  'New Arrival': null, 'Sale': null,
  'Shop By Offers': ['EOSS', '40% OFF'],
  'Shop By Age': SIZES.slice(0, 10),
  'Girls': null, 'Boys': null,
  'Shop by Category': ['Sets & Suits','Dresses','Tops','Winterwear','Jumpsuits','Bottoms','Nightwear'],
  'Shop by Occasion': OCC,
  'Trends': TRENDS,
}
const FILES = ['boy-denim','girl-green-dress','toddler-pumpkin','girl-purple-dress','kids-tracksuit','kids-pajama','girl-floral-bow','girl-pink-pleat','kids-hoodies','girl-kurta-skirt','girl-black-dots','boy-kurta','girl-sharara','girl-tulle-dress','boy-denim-jacket','boy-check-shirt']
const NAMES = ['Woven Sleeveless Rose Detail Party Dress','Sequin One Shoulder A-line Party Dress','Peplum Top and Skirt Set','Bow Detail Crop Top and Pant Set','Rose Applique Bubble Dress','Statement Twisted Bow Crop Top','Organza Rose Party Top','Knit Bow A-line Dress','Fur Halter Top with Pants Set','Floral Frill Jumpsuit','Denim Pinafore Dress','Boys Printed Shirt and Shorts Set']
const COLORS = [['Green',140],['Black',260],['Multi',300],['Hot pink',330],['Purple',280],['Yellow',50],['Blue',210],['Pink',345],['Red',5],['Wine',320]]
const catOf = n => /Jumpsuit/.test(n) ? 'Jumpsuits' : /Fur|Knit/.test(n) ? 'Winterwear' : /Set/.test(n) ? 'Sets & Suits' : /Dress|Pinafore/.test(n) ? 'Dresses' : 'Tops'

function make() {
  let seed = 7
  const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280
  const P = []
  for (let i = 0; i < 60; i++) {
    const n = NAMES[i % NAMES.length], c = COLORS[(i * 3) % COLORS.length]
    const boy = n.startsWith('Boys') || rnd() < 0.07
    const k = 2 + Math.floor(rnd() * 4), st = Math.floor(rnd() * (SIZES.length - k))
    P.push({ id: i, name: `${n} - ${c[0]}`, hue: c[1], price: (9 + Math.floor(rnd() * 30)) * 100 - 1,
      gender: boy ? 'Boys' : 'Girls', sizes: SIZES.slice(st, st + k), stock: rnd() > 0.18,
      sales: Math.floor(rnd() * 500), date: i, off: [0,0,31,44,14,47][i % 6], cat: catOf(n), occ: OCC[i % 5], trend: TRENDS[i % 8] })
  }
  ;[['Star Print Pyjama Set - Lilac',280],['Star Print Pyjama Set - Mustard',50],['Polka Dot Night Suit - Yellow',45],['Cloud Cotton Pyjama Set - Purple',270]].forEach((n, j) => {
    const i = 60 + j
    P.push({ id: i, name: n[0], hue: n[1], price: (11 + j * 3) * 100 - 1, gender: j % 2 ? 'Boys' : 'Girls', sizes: SIZES.slice(j, j + 4),
      stock: true, sales: 300 - j * 20, date: i, off: [0,31,14,0][j], cat: 'Nightwear', occ: 'Casual wear', trend: 'Elevated Essentials' })
  })
  return P
}
export const PRODUCTS = make()
export const inr = n => 'Rs. ' + n.toLocaleString('en-IN') + '.00'
export const oldPrice = p => (p.off ? Math.round(p.price / (1 - p.off / 100) / 100) * 100 - 1 : 0)

export function imgFor(p, alt = false) {
  const g = p.gender === 'Girls'
  const i = p.cat === 'Nightwear' ? 5
    : p.cat === 'Sets & Suits' && !alt ? [8, 4][p.id % 2]
    : g ? [6,7,10,9,1,3,12,13][(p.id + (alt ? 4 : 0)) % 8]
    : [11,0,2,14,15][(p.id + (alt ? 2 : 0)) % 5]
  const contain = i === 4 || i === 5 || i === 13
  return { src: `/images/${FILES[i]}.jpg`, style: contain ? { objectFit: 'contain', background: i === 4 ? '#ebebed' : '#fff' } : undefined }
}

export function matchNav(nav, p, wish) {
  if (!nav) return true
  const { g, v } = nav
  if (g === 'Wishlist') return wish.includes(p.id)
  if (g === 'Sale') return p.off > 0
  if (g === 'Girls' || g === 'Boys') return p.gender === g
  if (g === 'Shop By Offers') return v === 'EOSS' ? p.off > 0 : p.off >= 31
  if (g === 'Shop By Age') return p.sizes.includes(v)
  if (g === 'Shop by Category') return p.cat === v
  if (g === 'Shop by Occasion') return p.occ === v
  if (g === 'Trends') return p.trend === v
  return true
}
