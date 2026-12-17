'use client'

import { useState } from 'react'

export default function Footer({ say }) {
  const [email, setEmail] = useState('')
  const subscribe = () => {
    if (/^\S+@\S+\.\S+$/.test(email.trim())) { say('Thanks for subscribing!'); setEmail('') } else say('Please enter a valid email')
  }
  const demo = e => { e.preventDefault(); say('Demo link - page not built yet') }
  return (
    <footer>
      <div className="fg">
        <div><h5>Contact Us</h5>Customer care: 10AM – 7PM<br />support@example.com<br />Mumbai, India</div>
        <div><h5>About Us</h5>{['About Us', 'Sitemap', 'Blogs', 'Contact Us'].map(x => <a key={x} href="#" onClick={demo}>{x}</a>)}</div>
        <div><h5>Help</h5>{['Terms and Conditions', 'Return and Exchange Policy', 'Shipping Policy', 'Privacy Policy', 'FAQ'].map(x => <a key={x} href="#" onClick={demo}>{x}</a>)}</div>
        <div><h5>Join the list</h5>New arrivals, private sales and styling notes.
          <div style={{ display: 'flex', marginTop: 10 }}>
            <input type="email" placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)} style={{ flex: 1, minWidth: 0, padding: 9, border: '1px solid var(--line)', background: 'var(--bg)', color: 'var(--fg)' }} />
            <button className="pbtn" style={{ width: 'auto', padding: '0 16px' }} onClick={subscribe}>Subscribe</button>
          </div>
        </div>
      </div>
      <p style={{ textAlign: 'center', margin: '20px 0 0' }}>Demo project for practice · © 2026</p>
    </footer>
  )
}
