import { negocio } from "@/content/negocio";
import { reais } from "@/lib/formatar";
import { linkWhatsApp } from "@/lib/whatsapp";

export function Promocoes() {
  if (!negocio.promocoes.length) return null;
  return (
    <section
      id="promocoes"
      aria-labelledby="t-promo"
      className="bg-principal px-5 py-16 text-white sm:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <h2 id="t-promo" className="text-[clamp(40px,6vw,64px)]">
          Promoções da semana
        </h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {negocio.promocoes.map((p) => (
            <li
              key={p.titulo}
              className="flex flex-col rounded-3xl bg-escuro p-6"
            >
              <span className="self-start rounded-full bg-destaque px-3 py-1 text-sm font-bold text-escuro">
                {p.quando}
              </span>
              <h3 className="mt-4 text-4xl">{p.titulo}</h3>
              <p className="mt-2 text-white/75">{p.texto}</p>
              <div className="mt-auto flex items-end justify-between gap-3 pt-6">
                {p.preco ? (
                  <span className="numeros font-display text-4xl font-black text-destaque">
                    {reais(p.preco)}
                  </span>
                ) : (
                  <span />
                )}
                <a
                  href={linkWhatsApp(
                    negocio.whatsapp,
                    `Olá! Quero aproveitar a promoção "${p.titulo}".`,
                  )}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex min-h-11 items-center rounded-full bg-white px-5 font-bold text-escuro"
                >
                  Quero essa
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
