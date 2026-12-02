import { Clock, MapPin, Navigation, ShoppingBag } from 'lucide-react'
import {
  ADDRESS_LINE_1,
  ADDRESS_LINE_2,
  MAPS_DIRECTIONS_URL,
  MAPS_EMBED_URL,
  OPENING_HOURS,
  WHATSAPP_DEFAULT_MSG,
  WHATSAPP_DISPLAY,
  whatsappLink,
} from '../config'
import { Reveal, SectionTitle, WhatsAppIcon } from './ui'

export function Location() {
  const info = [
    { icon: MapPin, title: 'Endereço', lines: [ADDRESS_LINE_1, ADDRESS_LINE_2] },
    { icon: Clock, title: 'Horário', lines: [OPENING_HOURS, 'Fechado às segundas'] },
    { icon: ShoppingBag, title: 'Delivery', lines: ['Entregamos pelo iFood e pela 99Food'] },
  ]

  return (
    <section id="localizacao" className="bg-wine-950 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle
          eyebrow="Venha nos visitar"
          title={
            <>
              Onde fica o <span className="text-gold-gradient italic">Reino</span>
            </>
          }
          subtitle="Passe aqui para buscar seus salgados quentinhos."
        />

        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <Reveal className="flex flex-col gap-4">
            {info.map((i) => (
              <div key={i.title} className="flex gap-4 rounded-2xl border border-gold-500/15 bg-wine-900 p-5">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-gold-500/15 text-gold-400">
                  <i.icon className="size-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-semibold text-gold-300">{i.title}</h3>
                  {i.lines.map((l) => (
                    <p key={l} className="text-cream-200/85">
                      {l}
                    </p>
                  ))}
                </div>
              </div>
            ))}
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              <a
                href={MAPS_DIRECTIONS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 px-5 py-3.5 font-bold text-wine-900 transition hover:bg-gold-400"
              >
                <Navigation className="size-5" aria-hidden="true" />
                Como chegar
              </a>
              <a
                href={whatsappLink(WHATSAPP_DEFAULT_MSG)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-zap px-5 py-3 font-bold text-cream-50 transition hover:bg-zap"
              >
                <WhatsAppIcon className="size-5" />
                {WHATSAPP_DISPLAY}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="min-h-80 overflow-hidden rounded-3xl border-4 border-gold-500/40 shadow-2xl">
            <iframe
              title="Mapa: Reino dos Salgados, Rua José do Patrocínio, 135, Queimados - RJ"
              src={MAPS_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="size-full min-h-80 border-0"
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
