import { MessageCircle } from 'lucide-react'
import { Logo, Instagram } from './ui'
import { brand, waLink } from '../data/content'

const nav = [['Home', 'home'], ['Our Story', 'story'], ['Menu', 'menu'], ['Gallery', 'gallery'], ['Contact', 'contact']]
export default function Footer() {
  return (
    <footer className="bg-choc px-5 pb-8 pt-28 text-cream md:px-8 md:pt-40">
      <div className="mx-auto max-w-7xl">
        <p className="font-display text-[clamp(2.4rem,8vw,7rem)] font-black leading-[.95] text-pink">One spoon.<br />Endless happiness.</p>
        <div className="mt-16 grid gap-10 md:grid-cols-3">
          <Logo className="text-5xl" tone="#F58BC1" />
          <ul className="space-y-2">{nav.map(([l, id]) => <li key={id}><a className="ulink" href={`#${id}`}>{l}</a></li>)}</ul>
          <div className="space-y-3 text-cream/80">
            <a className="flex items-center gap-2 hover:text-pink" href={brand.instagram} target="_blank" rel="noreferrer"><Instagram size={18} /> {brand.handle}</a>
            <a className="flex items-center gap-2 hover:text-pink" href={waLink}><MessageCircle size={18} /> WhatsApp</a>
            <p>{brand.phone}</p><p>{brand.address}</p>
          </div>
        </div>
        <p className="mt-14 border-t border-cream/15 pt-6 text-sm text-cream/60">© {new Date().getFullYear()} Le Fressa &amp; Choco. All rights reserved. Demo website concept.</p>
      </div>
    </footer>
  )
}
