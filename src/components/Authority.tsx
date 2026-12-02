import { animate, motion, useInView, useMotionValue, useTransform } from 'framer-motion'
import { Factory, Flame, Heart } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { YEARS_OF_TRADITION } from '../config'
import { Crown, Reveal } from './ui'

function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const value = useMotionValue(0)
  const rounded = useTransform(value, (v) => Math.round(v))

  useEffect(() => {
    if (inView) {
      const controls = animate(value, to, { duration: 1.8, ease: 'easeOut' })
      return () => controls.stop()
    }
  }, [inView, to, value])

  return <motion.span ref={ref}>{rounded}</motion.span>
}

const pillars = [
  {
    icon: Factory,
    title: 'Fábrica própria',
    text: 'Produzimos cada salgado do zero, com padrão e controle de qualidade.',
  },
  {
    icon: Flame,
    title: 'Fresquinho todo dia',
    text: 'Fritos na hora para chegar quentinho e crocante até você.',
  },
  {
    icon: Heart,
    title: 'Tradição de bairro',
    text: 'Gente da casa: atendimento de quem conhece e cuida dos clientes.',
  },
]

export function Authority() {
  return (
    <section className="relative overflow-hidden bg-wine-900 py-24 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_1.3fr]">
        <Reveal className="text-center lg:text-left">
          <Crown className="mx-auto mb-4 w-14 text-gold-500 lg:mx-0" />
          <p className="font-display leading-none font-black">
            <span className="text-gold-gradient text-[7rem] sm:text-[9rem]">
              +<Counter to={YEARS_OF_TRADITION} />
            </span>
          </p>
          <p className="mt-2 font-royal text-2xl font-extrabold tracking-wider text-cream-50 uppercase">
            anos de tradição
          </p>
          <p className="mx-auto mt-4 max-w-md text-cream-200/80 lg:mx-0">
            Há mais de uma década servindo salgados em Queimados. A receita mudou pouco, porque o
            sabor já domina.
          </p>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-3 lg:grid-cols-1">
          {pillars.map((p, i) => (
            <Reveal
              key={p.title}
              delay={0.12 * i}
              className="flex flex-col items-center gap-4 rounded-2xl border border-gold-500/20 bg-wine-800/60 p-6 text-center lg:flex-row lg:text-left"
            >
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gold-500 text-wine-900">
                <p.icon className="size-7" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-xl font-black text-cream-50">{p.title}</h3>
                <p className="mt-1 text-sm text-cream-200/75">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
