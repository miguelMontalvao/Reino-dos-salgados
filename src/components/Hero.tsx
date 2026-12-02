import { motion, useScroll, useTransform } from 'framer-motion'
import { Clock, MapPin } from 'lucide-react'
import { useRef } from 'react'
import logo from '../assets/logo.webp'
import { OPENING_HOURS_SHORT, YEARS_OF_TRADITION } from '../config'
import { BolinhaArt, CoxinhaArt } from './SalgadoArt'
import { OrderButtons, Sparkle } from './ui'

const sparkles = [
  { top: '8%', left: '14%', size: 22, delay: 0 },
  { top: '18%', left: '84%', size: 16, delay: 0.8 },
  { top: '72%', left: '6%', size: 14, delay: 1.6 },
  { top: '82%', left: '80%', size: 24, delay: 0.4 },
  { top: '44%', left: '96%', size: 12, delay: 2.1 },
  { top: '2%', left: '58%', size: 12, delay: 1.2 },
]

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const coxinhaY = useTransform(scrollYProgress, [0, 1], [0, 260])
  const coxinhaR = useTransform(scrollYProgress, [0, 1], [-18, 22])
  const bolinhaY = useTransform(scrollYProgress, [0, 1], [0, -180])
  const logoY = useTransform(scrollYProgress, [0, 1], [0, 90])

  return (
    <section
      id="inicio"
      ref={ref}
      className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_70%_40%,var(--color-wine-700),var(--color-wine-900)_55%,var(--color-wine-950))] pt-28 pb-20 sm:pt-32 lg:pb-28"
    >
      {/* Salgados em parallax */}
      <motion.div
        style={{ y: coxinhaY, rotate: coxinhaR }}
        className="pointer-events-none absolute top-[24%] -left-3 -z-10 w-14 opacity-90 drop-shadow-2xl sm:top-[30%] sm:left-[3%] sm:w-24 lg:top-[70%] lg:left-[42%] lg:w-24"
      >
        <CoxinhaArt />
      </motion.div>
      <motion.div
        style={{ y: bolinhaY }}
        className="pointer-events-none absolute top-24 -right-4 -z-10 w-16 opacity-90 drop-shadow-2xl sm:right-[4%] sm:w-20 lg:top-28 lg:right-[2%]"
      >
        <BolinhaArt />
      </motion.div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr]">
        {/* Texto */}
        <div className="order-2 text-center lg:order-1 lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold-500/40 bg-gold-500/10 px-4 py-1.5 font-royal text-[11px] font-bold tracking-[0.12em] whitespace-nowrap text-gold-300 uppercase sm:text-xs sm:tracking-[0.2em]"
          >
            <Sparkle className="size-3 text-gold-400" />
            Há mais de {YEARS_OF_TRADITION} anos em Queimados
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="font-display text-5xl leading-[1.02] font-black text-cream-50 sm:text-6xl lg:text-7xl"
          >
            O salgado que <span className="text-gold-gradient italic">reina</span> no seu bairro
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="mx-auto mt-6 max-w-xl text-lg text-cream-200/85 lg:mx-0"
          >
            Coxinha crocante, bolinha de queijo, kibe e cachorro-quente caprichado. Feitos na nossa
            própria fábrica, fresquinhos todo dia. <strong className="text-gold-300">Sabor que domina.</strong>
          </motion.p>

          <motion.div
            id="pedir"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.7 }}
            className="mt-9"
          >
            <OrderButtons shine className="justify-center lg:justify-start" />
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-cream-200/75 lg:justify-start"
          >
            <li className="flex items-center gap-2">
              <Clock className="size-4 text-gold-400" aria-hidden="true" />
              {OPENING_HOURS_SHORT}
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="size-4 text-gold-400" aria-hidden="true" />
              Paraíso, Queimados – RJ
            </li>
          </motion.ul>
        </div>

        {/* Mascote com raios e brilhos */}
        <motion.div style={{ y: logoY }} className="relative order-1 mx-auto w-full max-w-[18rem] sm:max-w-sm lg:order-2 lg:max-w-md">
          <div className="royal-rays absolute -inset-[45%] -z-10 animate-spin-slow rounded-full" aria-hidden="true" />
          <div className="absolute inset-[8%] -z-10 rounded-full bg-gold-500/25 blur-3xl" aria-hidden="true" />

          {sparkles.map((s, i) => (
            <motion.span
              key={i}
              className="absolute text-gold-300"
              style={{ top: s.top, left: s.left, width: s.size, height: s.size }}
              animate={{ scale: [0, 1, 0], rotate: [0, 90, 180], opacity: [0, 1, 0] }}
              transition={{ duration: 2.6, repeat: Infinity, delay: s.delay, ease: 'easeInOut' }}
            >
              <Sparkle className="size-full drop-shadow-[0_0_6px_rgba(255,214,90,0.9)]" />
            </motion.span>
          ))}

          <motion.img
            src={logo}
            alt="Logo Reino dos Salgados: uma coxinha coroada sentada no trono"
            width={608}
            height={608}
            fetchPriority="high"
            initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: 0, y: [0, -14, 0] }}
            transition={{
              opacity: { duration: 0.6 },
              scale: { type: 'spring', stiffness: 120, damping: 12 },
              rotate: { type: 'spring', stiffness: 120, damping: 12 },
              y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.8 },
            }}
            className="relative w-full drop-shadow-[0_25px_40px_rgba(0,0,0,0.55)]"
          />
        </motion.div>
      </div>
    </section>
  )
}
