# Modelo Chamariz Cardápio (restaurantes e hamburguerias)

Site de cardápio digital com pedido pelo WhatsApp. Feito em Next.js + TypeScript + Tailwind.

## Rodar no computador

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## Adaptar para um novo cliente

Só dois arquivos mudam. Nenhum componente precisa ser alterado.

- `src/content/negocio.ts`: nome, chamada da capa, foto da capa, WhatsApp (55 + DDD + número), endereço, horários, taxa de entrega, formas de pagamento, cores e itens em destaque. Troque `demonstracao` para `false` no site real (ativa os dados estruturados para o Google e esconde o aviso de demo e o gerador de QR Code).
- `src/content/cardapio.ts`: categorias, itens, preços, adicionais. Use `indisponivel: true` para marcar algo esgotado e `destaque` para um selo como "Mais pedido".

Fotos do cliente vão em `public/fotos/` e entram no item como `foto: "/fotos/nome.jpg"`. As fotos da demo vêm do Unsplash (licença gratuita).

## QR Code das mesas

Cada mesa usa o link `https://SITE/?mesa=NUMERO`. O pedido chega no WhatsApp com o número da mesa.

## Verificar antes de entregar

```bash
npm run lint
npx tsc --noEmit
npm run build
```

## Publicar

Suba o projeto para um repositório no GitHub e importe na Vercel (plano gratuito). Cada alteração enviada ao GitHub publica sozinha.
