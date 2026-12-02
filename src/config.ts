/**
 * Dados do negócio — edite aqui para atualizar o site inteiro.
 */

// TODO: substituir pelos links reais do cardápio quando estiverem prontos.
export const IFOOD_URL = 'https://www.ifood.com.br/'
export const NOVENTA_URL = 'https://99app.com/'

export const WHATSAPP_NUMBER = '5521968933316'
export const WHATSAPP_DISPLAY = '(21) 96893-3316'

export const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

export const WHATSAPP_DEFAULT_MSG =
  'Olá, Reino dos Salgados! Vim pelo site e gostaria de fazer um pedido.'

export const ADDRESS_LINE_1 = 'Rua José do Patrocínio, 135 – Paraíso'
export const ADDRESS_LINE_2 = 'Queimados – RJ, 26380-460'
const ADDRESS_QUERY = 'Rua José do Patrocínio, 135 - Paraíso, Queimados - RJ, 26380-460'

export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(ADDRESS_QUERY)}&output=embed`
export const MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS_QUERY)}`

export const OPENING_HOURS = 'Terça a domingo, das 15h às 00h'
export const OPENING_HOURS_SHORT = 'Ter a Dom · 15h às 00h'

export const YEARS_OF_TRADITION = 10

export const FLAVORS = [
  'Coxinha de Frango',
  'Bolinha de Queijo',
  'Kibe',
  'Enroladinho de Salsicha',
  'Croquete de Calabresa',
  'Croquete de Queijo e Presunto',
  'Bacon e Cheddar',
] as const

export const ATYLUS_URL = 'https://atylus.com.br/'
