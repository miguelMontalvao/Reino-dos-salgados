import { Sparkle } from './ui'

const items = [
  'Coxinha',
  'Bolinha de Queijo',
  'Kibe',
  'Enroladinho',
  'Croquete',
  'Bacon e Cheddar',
  'Cachorro-Quente',
  'Sabor que domina',
]

export function Marquee({ reverse = false }: { reverse?: boolean }) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((t) => (
        <li key={t} className="flex items-center gap-6 px-3 font-royal text-lg font-extrabold tracking-widest whitespace-nowrap uppercase sm:text-2xl">
          {t}
          <Sparkle className="size-4 sm:size-5" />
        </li>
      ))}
    </ul>
  )

  return (
    <div
      className={`relative z-10 overflow-hidden border-y-4 border-wine-950 bg-gold-500 py-3 text-wine-900 shadow-xl ${
        reverse ? 'rotate-1' : '-rotate-1'
      } -mx-4`}
    >
      <div className={`flex w-max animate-marquee ${reverse ? '[animation-direction:reverse]' : ''}`}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
