import { motion } from 'framer-motion'
import logo from '../assets/logo.webp'
import {
  ADDRESS_LINE_1,
  ADDRESS_LINE_2,
  ATYLUS_URL,
  OPENING_HOURS,
  WHATSAPP_DEFAULT_MSG,
  WHATSAPP_DISPLAY,
  whatsappLink,
} from '../config'
import { OrderButtons, Reveal, WhatsAppIcon } from './ui'

const YEAR = new Date().getFullYear()

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_center,var(--color-wine-700),var(--color-wine-900)_70%)] py-24 text-center">
      <div className="royal-rays absolute top-1/2 left-1/2 -z-0 size-[60rem] -translate-1/2 animate-spin-slow opacity-60" aria-hidden="true" />
      <Reveal className="relative mx-auto max-w-3xl px-4">
        <h2 className="font-display text-4xl leading-tight font-black text-cream-50 sm:text-6xl">
          Seu pedido real está a <span className="text-gold-gradient italic">um clique</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-cream-200/85">
          Abrimos de terça a domingo, das 15h à meia-noite. Peça pelo app que preferir.
        </p>
        <OrderButtons shine className="mt-10 justify-center" />
      </Reveal>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-gold-500/20 bg-wine-950 pt-14 pb-28 text-sm text-cream-200/75 sm:pb-10">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:grid-cols-3 sm:px-6">
        <div className="flex items-center gap-4">
          <img src={logo} alt="Reino dos Salgados" width={80} height={80} loading="lazy" className="size-20" />
          <p className="font-royal text-xs font-bold tracking-[0.25em] text-gold-400 uppercase">Sabor que domina</p>
        </div>
        <div>
          <h3 className="mb-2 font-semibold text-gold-300">Endereço</h3>
          <p>{ADDRESS_LINE_1}</p>
          <p>{ADDRESS_LINE_2}</p>
        </div>
        <div>
          <h3 className="mb-2 font-semibold text-gold-300">Atendimento</h3>
          <p>{OPENING_HOURS}</p>
          <a
            href={whatsappLink(WHATSAPP_DEFAULT_MSG)}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gold-400"
          >
            WhatsApp: {WHATSAPP_DISPLAY}
          </a>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-cream-100/10 px-4 pt-6 text-xs sm:flex-row sm:px-6">
        <p>© {YEAR} Reino dos Salgados. Todos os direitos reservados.</p>
        <p>
          Produzido por{' '}
          <a
            href={ATYLUS_URL}
            target="_blank"
            rel="noopener"
            className="font-semibold text-gold-400 underline-offset-4 hover:underline"
          >
            Atylus Soluções Digitais
          </a>
        </p>
      </div>
    </footer>
  )
}

export function FloatingWhatsApp() {
  return (
    <motion.a
      href={whatsappLink(WHATSAPP_DEFAULT_MSG)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: 'spring', stiffness: 200, damping: 14 }}
      whileHover={{ scale: 1.08 }}
      className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-zap opacity-30 motion-reduce:hidden" aria-hidden="true" />
      <span className="relative grid size-15 place-items-center rounded-full bg-zap text-white shadow-xl shadow-black/40">
        <WhatsAppIcon className="size-8" />
      </span>
    </motion.a>
  )
}
