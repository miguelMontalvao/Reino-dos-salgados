import { AnimatePresence, motion } from 'framer-motion'
import { Building2, Minus, PartyPopper, Plus, Store } from 'lucide-react'
import { useMemo, useState } from 'react'
import { FLAVORS, whatsappLink } from '../config'
import { Reveal, SectionTitle, WhatsAppIcon } from './ui'

const STEP = 25

const purposes = [
  { id: 'Revenda (lanchonete, padaria, mercado)', label: 'Revenda', icon: Store },
  { id: 'Festa ou evento', label: 'Festa / evento', icon: PartyPopper },
  { id: 'Empresa', label: 'Empresa', icon: Building2 },
] as const

type Flavor = (typeof FLAVORS)[number]

export function Wholesale() {
  const [qty, setQty] = useState<Record<Flavor, number>>(
    () => Object.fromEntries(FLAVORS.map((f) => [f, 0])) as Record<Flavor, number>,
  )
  const [purpose, setPurpose] = useState<string>(purposes[0].id)
  const [name, setName] = useState('')
  const [city, setCity] = useState('')

  const total = useMemo(() => Object.values(qty).reduce((a, b) => a + b, 0), [qty])

  const change = (f: Flavor, delta: number) =>
    setQty((q) => ({ ...q, [f]: Math.max(0, q[f] + delta) }))

  const setExact = (f: Flavor, v: string) => {
    const n = Number.parseInt(v.replace(/\D/g, ''), 10)
    setQty((q) => ({ ...q, [f]: Number.isNaN(n) ? 0 : Math.min(n, 99999) }))
  }

  const message = useMemo(() => {
    const lines = FLAVORS.filter((f) => qty[f] > 0).map((f) => `• ${f}: ${qty[f]} un.`)
    return [
      'Olá, Reino dos Salgados! Quero um orçamento de *ATACADO*:',
      '',
      ...(lines.length ? lines : ['(ainda vou definir os sabores)']),
      '',
      total > 0 ? `*Total: ${total} salgados*` : '',
      `Finalidade: ${purpose}`,
      name.trim() ? `Nome: ${name.trim()}` : '',
      city.trim() ? `Cidade/Bairro: ${city.trim()}` : '',
      '',
      '(Enviado pelo site)',
    ]
      .filter((l, i, arr) => l !== '' || arr[i - 1] !== '')
      .join('\n')
  }, [qty, total, purpose, name, city])

  return (
    <section id="atacado" className="relative bg-cream-100 py-24 text-wine-900 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle
          light
          eyebrow="Direto da fábrica"
          title={
            <>
              Salgados no <span className="text-wine-600 italic">atacado</span>
            </>
          }
          subtitle="Tem lanchonete, padaria ou vai dar uma festa? Compre direto da nossa fábrica. Monte seu pedido abaixo e receba o orçamento pelo WhatsApp."
        />

        <Reveal className="grid overflow-hidden rounded-3xl bg-white shadow-2xl shadow-wine-900/15 lg:grid-cols-[1.4fr_1fr]">
          {/* Sabores */}
          <div className="p-6 sm:p-8">
            <h3 className="font-display text-2xl font-black">1. Escolha sabores e quantidades</h3>
            <ul className="mt-6 divide-y divide-wine-900/10">
              {FLAVORS.map((f) => (
                <li key={f} className="flex items-center justify-between gap-4 py-3">
                  <span className="font-medium">{f}</span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => change(f, -STEP)}
                      disabled={qty[f] === 0}
                      aria-label={`Diminuir ${f}`}
                      className="grid size-9 place-items-center rounded-full border border-wine-900/20 transition hover:bg-wine-900 hover:text-cream-50 disabled:pointer-events-none disabled:opacity-30"
                    >
                      <Minus className="size-4" />
                    </button>
                    <input
                      inputMode="numeric"
                      aria-label={`Quantidade de ${f}`}
                      value={qty[f]}
                      onChange={(e) => setExact(f, e.target.value)}
                      onFocus={(e) => e.target.select()}
                      className="w-16 rounded-lg border border-wine-900/15 bg-cream-50 py-1.5 text-center font-semibold tabular-nums outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/40"
                    />
                    <button
                      type="button"
                      onClick={() => change(f, STEP)}
                      aria-label={`Aumentar ${f}`}
                      className="grid size-9 place-items-center rounded-full bg-gold-500 text-wine-900 transition hover:bg-gold-400"
                    >
                      <Plus className="size-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-wine-900/60">Os botões somam de {STEP} em {STEP}. Você também pode digitar a quantidade.</p>
          </div>

          {/* Resumo */}
          <div className="flex flex-col gap-6 bg-wine-900 p-6 text-cream-100 sm:p-8">
            <div>
              <h3 className="font-display text-2xl font-black">2. Seus dados</h3>
              <fieldset className="mt-5">
                <legend className="mb-2 text-sm text-cream-200/80">O pedido é para:</legend>
                <div className="grid grid-cols-3 gap-2">
                  {purposes.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPurpose(p.id)}
                      aria-pressed={purpose === p.id}
                      className={`flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-xs font-semibold transition ${
                        purpose === p.id
                          ? 'border-gold-500 bg-gold-500 text-wine-900'
                          : 'border-cream-100/20 hover:border-gold-500/60'
                      }`}
                    >
                      <p.icon className="size-5" aria-hidden="true" />
                      {p.label}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div className="mt-4 grid gap-3">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu nome ou da empresa"
                  aria-label="Seu nome ou da empresa"
                  className="rounded-xl border border-cream-100/20 bg-wine-950/50 px-4 py-3 text-sm outline-none placeholder:text-cream-200/45 focus:border-gold-500"
                />
                <input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Cidade / bairro"
                  aria-label="Cidade ou bairro"
                  className="rounded-xl border border-cream-100/20 bg-wine-950/50 px-4 py-3 text-sm outline-none placeholder:text-cream-200/45 focus:border-gold-500"
                />
              </div>
            </div>

            <div className="mt-auto rounded-2xl border border-gold-500/30 bg-wine-950/40 p-5 text-center">
              <p className="font-royal text-xs font-bold tracking-[0.2em] text-gold-300 uppercase">Total do pedido</p>
              <p className="mt-1 font-display text-5xl font-black text-gold-400 tabular-nums" aria-live="polite">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={total}
                    initial={{ y: 16, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -16, opacity: 0 }}
                    className="inline-block"
                  >
                    {total}
                  </motion.span>
                </AnimatePresence>
              </p>
              <p className="text-sm text-cream-200/70">salgados</p>
            </div>

            <a
              href={whatsappLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-zap px-6 py-4 text-base font-bold text-white shadow-lg shadow-zap/25 transition hover:-translate-y-0.5 hover:brightness-110"
            >
              <WhatsAppIcon className="size-6" />
              Pedir orçamento no WhatsApp
            </a>
            <p className="-mt-3 text-center text-xs text-cream-200/60">
              Valores e pedido mínimo informados pelo WhatsApp.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
