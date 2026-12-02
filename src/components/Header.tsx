import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useState } from 'react'
import logo from '../assets/logo.webp'

const links = [
  { href: '#cardapio', label: 'Cardápio' },
  { href: '#atacado', label: 'Atacado' },
  { href: '#localizacao', label: 'Localização' },
]

export function Header() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 40))

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled ? 'bg-wine-950/90 shadow-lg shadow-black/30 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-20 sm:px-6">
        <a href="#inicio" className="flex items-center gap-3" aria-label="Reino dos Salgados — início">
          <img src={logo} alt="" width={48} height={48} className="size-11 sm:size-12" />
          <span className="font-royal text-base leading-none font-extrabold tracking-wide text-gold-400 sm:text-lg">
            Reino dos
            <br />
            Salgados
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-cream-100/85 transition-colors hover:text-gold-400"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#pedir"
          className="rounded-full bg-gold-500 px-5 py-2.5 text-sm font-bold text-wine-900 transition hover:bg-gold-400"
        >
          Peça agora
        </a>
      </div>
    </motion.header>
  )
}
