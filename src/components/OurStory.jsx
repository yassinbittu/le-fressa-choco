import { Hearts, Lines, Reveal } from './ui'
import { Heart } from 'lucide-react'

export default function OurStory() {
  return (
    <section id="story" className="relative overflow-hidden bg-pink-bg px-5 py-28 md:px-8 md:py-40">
      <span aria-hidden className="pointer-events-none absolute -left-6 top-10 select-none font-display text-[32vw] font-black leading-none text-pink/15">Sweet</span>
      <Hearts color="#F58BC1" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-[1.3fr_1fr]">
        <div>
          <Lines className="font-display text-[clamp(2.6rem,7.5vw,6.5rem)] font-black leading-[.92] text-choc" lines={['A little love', 'in every bowl.']} />
          <Reveal delay={0.2}><p className="mt-8 max-w-lg text-lg leading-relaxed text-choc-2">At Le Fressa &amp; Choco, every dessert is crafted to bring a smile. We believe great desserts are about more than ingredients — they are about moments, memories and happiness.</p></Reveal>
          <Reveal delay={0.3}><p className="mt-6 font-script text-4xl text-pink">Handcrafted with love, just for you!</p></Reveal>
        </div>
        <Reveal delay={0.2} className="relative mx-auto grid aspect-square w-full max-w-sm place-items-center">
          <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 h-full w-full" aria-hidden>
            <defs><path id="c" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" /></defs>
            <text className="fill-choc font-bold" fontSize="13" letterSpacing="5"><textPath href="#c">DESSERTS THAT MAKE YOU SMILE · MADE WITH LOVE · </textPath></text>
          </svg>
          <div className="grid h-[58%] w-[58%] place-items-center rounded-full bg-pink"><Heart size={72} fill="#FFF0F6" strokeWidth={0} className="animate-pulse" /></div>
        </Reveal>
      </div>
    </section>
  )
}
