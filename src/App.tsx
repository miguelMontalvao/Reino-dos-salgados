import { MotionConfig } from 'framer-motion'
import { Authority } from './components/Authority'
import { FinalCta, FloatingWhatsApp, Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Location } from './components/Location'
import { Marquee } from './components/Marquee'
import { Menu } from './components/Menu'
import { Wholesale } from './components/Wholesale'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Menu />
        <Authority />
        <Marquee reverse />
        <Wholesale />
        <Location />
        <FinalCta />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </MotionConfig>
  )
}
