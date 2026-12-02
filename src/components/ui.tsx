import { motion, type HTMLMotionProps } from 'framer-motion'
import type { ReactNode, SVGProps } from 'react'
import { IFOOD_URL, NOVENTA_URL, WHATSAPP_DEFAULT_MSG, whatsappLink } from '../config'

export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.43 9.43 0 0 1-1.45-5.03c0-5.2 4.24-9.43 9.45-9.43a9.38 9.38 0 0 1 9.43 9.45c0 5.2-4.24 9.43-9.44 9.43m8.03-17.47A11.28 11.28 0 0 0 12.05.7C5.8.7.7 5.79.7 12.05c0 2 .52 3.95 1.52 5.67L.6 23.3l5.7-1.5a11.33 11.33 0 0 0 5.43 1.39h.01c6.26 0 11.35-5.1 11.35-11.36 0-3.03-1.18-5.88-3.33-8.02" />
    </svg>
  )
}

/** Estrela de 4 pontas usada como brilho. */
export function Sparkle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
    </svg>
  )
}

export function Crown(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 40" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M4 12l14 10L32 2l14 20 14-10-6 24H10L4 12Z" />
      <rect x="10" y="34" width="44" height="6" rx="2" />
    </svg>
  )
}

/** Aparece suavemente ao entrar na tela. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  ...rest
}: { children: ReactNode; delay?: number; y?: number } & HTMLMotionProps<'div'>) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  light = false,
}: {
  eyebrow: string
  title: ReactNode
  subtitle?: ReactNode
  light?: boolean
}) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center">
      <p
        className={`mb-3 flex items-center justify-center gap-3 font-royal text-sm font-bold tracking-[0.25em] uppercase ${
          light ? 'text-wine-700' : 'text-gold-400'
        }`}
      >
        <span className="h-px w-8 bg-current opacity-60" />
        {eyebrow}
        <span className="h-px w-8 bg-current opacity-60" />
      </p>
      <h2
        className={`font-display text-4xl leading-tight font-black sm:text-5xl ${
          light ? 'text-wine-900' : 'text-cream-50'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base sm:text-lg ${light ? 'text-wine-800/80' : 'text-cream-200/80'}`}>
          {subtitle}
        </p>
      )}
    </Reveal>
  )
}

const btnBase =
  'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3.5 text-base font-semibold transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-gold-400'

/** Faixa de brilho que atravessa o botão. */
function Shine() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-shine bg-gradient-to-r from-transparent via-white/45 to-transparent"
    />
  )
}

export function OrderButtons({
  className = '',
  shine = false,
  light = false,
  whatsappMessage = WHATSAPP_DEFAULT_MSG,
}: {
  className?: string
  shine?: boolean
  /** Use sobre fundo claro. */
  light?: boolean
  whatsappMessage?: string
}) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${className}`}>
      <a
        href={IFOOD_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`${btnBase} bg-ifood text-white shadow-lg shadow-ifood/30`}
      >
        {shine && <Shine />}
        <ShopBagIcon className="size-5" />
        Pedir no iFood
      </a>
      <a
        href={NOVENTA_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`${btnBase} bg-noventa text-neutral-900 shadow-lg shadow-noventa/25`}
      >
        {shine && <Shine />}
        <ShopBagIcon className="size-5" />
        Pedir na 99Food
      </a>
      <a
        href={whatsappLink(whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className={`${btnBase} border-2 border-zap ${light ? 'bg-zap text-white' : 'bg-zap/10 text-cream-50 hover:bg-zap'}`}
      >
        <WhatsAppIcon className="size-5" />
        Chamar no WhatsApp
      </a>
    </div>
  )
}

function ShopBagIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  )
}
