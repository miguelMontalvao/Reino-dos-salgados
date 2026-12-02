import { motion } from 'framer-motion'
import hotdog from '../assets/cachorro-quente.webp'
import salgados from '../assets/salgados-mix.webp'
import { FLAVORS } from '../config'
import { OrderButtons, Reveal, SectionTitle, Sparkle } from './ui'

export function Menu() {
  return (
    <section id="cardapio" className="relative bg-cream-100 py-24 text-wine-900 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle
          light
          eyebrow="Nosso cardápio"
          title={
            <>
              Escolha seu <span className="text-wine-600 italic">favorito</span>
            </>
          }
          subtitle="Veja os preços e as promoções do dia direto no iFood ou na 99Food. Peça em poucos cliques e receba em casa."
        />

        <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr]">
          {/* Salgados */}
          <Reveal className="overflow-hidden rounded-3xl bg-wine-900 text-cream-100 shadow-2xl shadow-wine-900/25">
            <div className="relative aspect-[4/3] overflow-hidden">
              <motion.img
                src={salgados}
                alt="Bandeja com coxinhas, kibes, bolinhas de queijo e enroladinhos de salsicha"
                loading="lazy"
                width={1200}
                height={900}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
                className="size-full object-cover"
              />
              <span className="absolute top-4 left-4 rounded-full bg-gold-500 px-4 py-1.5 font-royal text-xs font-extrabold tracking-widest text-wine-900 uppercase shadow-lg">
                Fritos na hora
              </span>
            </div>
            <div className="p-6 sm:p-8">
              <h3 className="font-display text-3xl font-black">Salgadinhos</h3>
              <p className="mt-2 text-cream-200/80">Massa leve, recheio generoso e casquinha crocante.</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {FLAVORS.map((f, i) => (
                  <motion.li
                    key={f}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.05 * i }}
                    className="flex items-center gap-1.5 rounded-full border border-gold-500/40 bg-gold-500/10 px-3.5 py-1.5 text-sm text-gold-300"
                  >
                    <Sparkle className="size-2.5" />
                    {f}
                  </motion.li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Cachorro-quente */}
          <Reveal delay={0.15} className="flex flex-col overflow-hidden rounded-3xl bg-wine-900 text-cream-100 shadow-2xl shadow-wine-900/25">
            <div className="relative aspect-square overflow-hidden bg-[#3b2418] lg:aspect-auto lg:flex-1">
              <motion.img
                src={hotdog}
                alt="Dois cachorros-quentes com batata palha e refrigerante"
                loading="lazy"
                width={1000}
                height={1000}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
                className="size-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8">
              <h3 className="font-display text-3xl font-black">Cachorro-Quente</h3>
              <p className="mt-2 text-cream-200/80">
                Pão macio, recheio caprichado e muita batata palha. Perfeito com um refri gelado.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-14 flex flex-col items-center gap-5 text-center">
          <p className="font-display text-2xl font-black sm:text-3xl">Bateu a fome? Peça agora mesmo:</p>
          <OrderButtons
            light
            className="justify-center"
            whatsappMessage="Olá! Vi o cardápio no site e quero fazer um pedido."
          />
        </Reveal>
      </div>
    </section>
  )
}
