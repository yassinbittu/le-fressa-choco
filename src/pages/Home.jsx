import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import SignatureDesserts from '../components/SignatureDesserts'
import PreparationStory from '../components/PreparationStory'
import OurStory from '../components/OurStory'
import WhyChooseUs from '../components/WhyChooseUs'
import Gallery from '../components/Gallery'
import ContactSection from '../components/ContactSection'
import Footer from '../components/Footer'
import { Drip } from '../components/ui'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <Drip color="#35120F" />
        <SignatureDesserts />
        <div className="h-24 md:h-32 bg-choc" aria-hidden />
        <PreparationStory />
        <Drip color="#35120F" />
        <OurStory />
        <WhyChooseUs />
        <Gallery />
        <ContactSection />
      </main>
      <Drip color="#F58BC1" className="bg-choc" />
      <Footer />
    </>
  )
}
