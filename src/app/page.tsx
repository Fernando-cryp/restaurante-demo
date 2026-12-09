import { Cardapio } from "@/components/Cardapio";
import { Diferenciais } from "@/components/Diferenciais";
import { Hero } from "@/components/Hero";
import { Historia } from "@/components/Historia";
import { Promocoes } from "@/components/Promocoes";
import { Localizacao } from "@/components/Localizacao";
import { Perguntas } from "@/components/Perguntas";
import { QrMesas } from "@/components/QrMesas";
import { SeloChamariz } from "@/components/SeloChamariz";
import { cardapio } from "@/content/cardapio";
import { negocio } from "@/content/negocio";

const DIAS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

function dadosEstruturados() {
  const { rua, bairro, cidade, uf, cep } = negocio.endereco;
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: negocio.nome,
    description: negocio.descricao,
    url: negocio.siteUrl,
    telephone: `+${negocio.whatsapp}`,
    servesCuisine: "Hambúrguer",
    address: {
      "@type": "PostalAddress",
      streetAddress: rua,
      addressLocality: `${bairro}, ${cidade}`,
      addressRegion: uf,
      postalCode: cep,
      addressCountry: "BR",
    },
    openingHoursSpecification: negocio.horarios
      .filter((h) => h.abre && h.fecha)
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: DIAS[h.dia],
        opens: h.abre,
        closes: h.fecha,
      })),
    hasMenu: {
      "@type": "Menu",
      hasMenuSection: cardapio.map((c) => ({
        "@type": "MenuSection",
        name: c.nome,
        hasMenuItem: c.itens.map((i) => ({
          "@type": "MenuItem",
          name: i.nome,
          description: i.descricao,
          offers: {
            "@type": "Offer",
            price: i.preco.toFixed(2),
            priceCurrency: "BRL",
          },
        })),
      })),
    },
  };
}

function faqEstruturado() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: negocio.faq.map((f) => ({
      "@type": "Question",
      name: f.pergunta,
      acceptedAnswer: { "@type": "Answer", text: f.resposta },
    })),
  };
}

const jsonLd = (dados: object) =>
  JSON.stringify(dados).replace(/</g, "\\u003c");

export default function Pagina() {
  return (
    <>
      {!negocio.demonstracao && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(dadosEstruturados()) }}
        />
      )}
      {!negocio.demonstracao && negocio.faq.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(faqEstruturado()) }}
        />
      )}
      <Hero />
      <Diferenciais />
      <Cardapio />
      <Promocoes />
      <Historia />
      <Perguntas />
      <Localizacao />
      <QrMesas />
      <footer className="border-t border-white/10 bg-escuro px-5 py-8 text-sm text-white/60 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <span>{negocio.nome}</span>
          <SeloChamariz />
        </div>
      </footer>
    </>
  );
}
