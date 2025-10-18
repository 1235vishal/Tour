import Hero from '../components/Hero.jsx'
import FeaturedDestinations from '../sections/FeaturedDestinations.jsx'
import Packages from '../sections/Packages.jsx'
import Testimonials from '../sections/Testimonials.jsx'
import CTA from '../sections/CTA.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedDestinations />
      <Packages />
      <Testimonials />
      <CTA />
    </>
  )
}