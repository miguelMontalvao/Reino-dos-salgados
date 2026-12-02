# Reino dos Salgados — Landing Page

Landing page de conversão da lanchonete **Reino dos Salgados** (Queimados – RJ).

**Stack:** React + TypeScript, Vite, Tailwind CSS v4, Framer Motion.

## Rodar localmente

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Deploy na Vercel: importar o repositório. O preset "Vite" já é detectado (build `npm run build`, saída `dist`).

## Onde editar os dados

Tudo fica em `src/config.ts`: links do iFood e da 99Food (**ainda placeholders**), WhatsApp, endereço, horário e sabores.

## Seções

1. Hero com mascote animado (raios dourados, brilhos e parallax) e botões iFood / 99Food / WhatsApp
2. Faixa animada (marquee) com os sabores
3. Cardápio (fotos + sabores, sem preços)
4. Autoridade: +10 anos de tradição, fábrica própria
5. Atacado: simulador que monta o pedido e envia pelo WhatsApp
6. Localização com Google Maps
7. CTA final e rodapé (Produzido por Atylus Soluções Digitais)

---
Produzido por [Atylus Soluções Digitais](https://atylus.com.br/)
