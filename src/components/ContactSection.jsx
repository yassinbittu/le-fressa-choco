import { MapPin, Phone, Clock } from 'lucide-react'
import { Btn, Lines, Reveal, Instagram } from './ui'
import { brand, mapLink, waLink } from '../data/content'

export default function ContactSection() {
  const row = 'flex gap-4'
  return (
    <section id="contact" className="bg-pink px-5 pb-32 pt-24 md:px-8 md:pb-44 md:pt-32">
      <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-[1.2fr_1fr]">
        <div>
          <Lines className="font-cond text-[clamp(3rem,8.5vw,7.5rem)] uppercase leading-[.93]" lines={['Your next', 'favourite bowl', <span key="w" className="text-white">is waiting.</span>]} />
          <Reveal delay={0.2}><div className="mt-9 flex flex-wrap gap-3">
            <Btn href={mapLink} variant="choc" target={brand.mapsUrl ? '_blank' : undefined} rel="noreferrer">GET DIRECTIONS</Btn>
            <Btn href={waLink} variant="white" target={brand.whatsapp ? '_blank' : undefined} rel="noreferrer">CHAT ON WHATSAPP</Btn>
          </div></Reveal>
        </div>
        <Reveal delay={0.15} className="space-y-6 self-end">
          <div className={row}><MapPin className="mt-1 shrink-0" /><p>{brand.address}</p></div>
          <div className={row}><Phone className="mt-1 shrink-0" /><p>{brand.phoneRaw ? <a className="ulink" href={`tel:${brand.phoneRaw}`}>{brand.phone}</a> : brand.phone}</p></div>
          <div className={row}><Instagram className="mt-1 shrink-0" /><a className="ulink" href={brand.instagram} target="_blank" rel="noreferrer">{brand.handle}</a></div>
          <div className={row}><Clock className="mt-1 shrink-0" /><dl>{brand.hours.map(([d, h]) => <div key={d} className="flex gap-4"><dt className="w-40 font-bold">{d}</dt><dd>{h}</dd></div>)}</dl></div>
        </Reveal>
      </div>
    </section>
  )
}
