import { motion } from 'framer-motion'
import { Btn, Lines, Instagram } from './ui'
import { brand, gallery } from '../data/content'

export default function Gallery() {
  return (
    <section id="gallery" className="bg-pink-light px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Lines className="font-display text-[clamp(2.4rem,6vw,5rem)] font-black leading-[.95]" lines={['Sweet moments,', 'one bowl at a time.']} />
          <Btn href={brand.instagram} target="_blank" rel="noreferrer" variant="choc"><Instagram size={16} /> FOLLOW US FOR SWEET UPDATES</Btn>
        </div>
        <div className="mt-12 grid auto-rows-[150px] grid-flow-dense grid-cols-2 gap-3 md:auto-rows-[210px] md:grid-cols-4 md:gap-4">
          {gallery.map((g, i) => (
            <motion.figure key={i} className={`group relative overflow-hidden rounded-[1.6rem] ${g.cls}`} style={{ background: g.bg, color: g.fg }}
              initial={{ clipPath: 'inset(100% 0 0 0)' }} whileInView={{ clipPath: 'inset(0% 0 0 0)' }} viewport={{ once: true, margin: '-5%' }} transition={{ duration: 0.9, delay: (i % 3) * 0.1, ease: [0.7, 0, 0.2, 1] }}>
              {g.src && <img src={g.src} alt={g.big} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />}
              {!g.src && (
                <figcaption className="flex h-full flex-col justify-end p-5 transition-transform duration-700 group-hover:scale-[1.06] group-hover:origin-bottom-left">
                  <span className="font-display text-xl font-black leading-[1] md:text-3xl">{g.big}</span>
                  {g.small && <span className="mt-1 font-script text-xl md:text-2xl">{g.small}</span>}
                </figcaption>
              )}
              <span aria-hidden className="absolute left-5 top-0 h-6 w-3 rounded-b-full bg-choc/80 transition-all duration-500 group-hover:h-14" />
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
