import { motion } from 'framer-motion'
import { Sprout, CakeSlice, Heart, Smile } from 'lucide-react'
import { Lines } from './ui'

const items = [
  [Sprout, 'Premium Ingredients', 'Chosen with care, because it shows in every spoonful.'],
  [CakeSlice, 'Freshly Made', 'Crafted fresh, not sitting around waiting for you.'],
  [Heart, 'Rich & Irresistible', 'Deep chocolate flavour that is hard to put down.'],
  [Smile, 'Made to Happen', 'Desserts for the moments worth remembering.'],
]
export default function WhyChooseUs() {
  return (
    <section className="bg-cream px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-7xl">
        <Lines className="font-display text-[clamp(2.2rem,5vw,4.5rem)] font-black leading-[.95]" lines={['Why you will', 'come back.']} />
        <div className="mt-14 grid gap-y-12 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-choc/15">
          {items.map(([Icon, t, d], i) => (
            <motion.div key={t} className="group lg:px-8 lg:first:pl-0" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.7 }}>
              <motion.div whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }} transition={{ duration: 0.6 }} className="grid h-16 w-16 place-items-center rounded-full bg-pink text-choc"><Icon size={30} strokeWidth={1.8} /></motion.div>
              <h3 className="mt-5 font-display text-2xl font-black">{t}</h3>
              <p className="mt-2 max-w-[16rem] text-choc-2">{d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
