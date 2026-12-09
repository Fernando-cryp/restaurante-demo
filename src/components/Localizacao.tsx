import { negocio } from "@/content/negocio";
import { faixaHorario } from "@/lib/formatar";
import { linkWhatsApp } from "@/lib/whatsapp";

const PASSOS = [
  {
    titulo: "Escolha",
    texto: "Monte seu lanche com adicionais e observações.",
  },
  {
    titulo: "Envie",
    texto: "O pedido abre pronto no WhatsApp. É só tocar em enviar.",
  },
  { titulo: "Receba", texto: "A gente confirma na hora e prepara na brasa." },
];

export function Localizacao() {
  const { rua, bairro, cidade, uf } = negocio.endereco;
  const mapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${rua}, ${bairro}, ${cidade}, ${uf}`)}`;

  return (
    <>
      <section
        aria-labelledby="t-como"
        className="bg-destaque px-5 py-14 text-escuro sm:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <h2 id="t-como" className="text-[clamp(40px,6vw,64px)]">
            Pedir é rápido
          </h2>
          <ol className="mt-8 grid gap-8 sm:grid-cols-3">
            {PASSOS.map((p, n) => (
              <li key={p.titulo} className="flex gap-4">
                <span className="font-display text-6xl leading-none font-black opacity-35">
                  {n + 1}
                </span>
                <div>
                  <h3 className="text-3xl">{p.titulo}</h3>
                  <p className="mt-1 max-w-[30ch]">{p.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="onde"
        aria-labelledby="t-onde"
        className="bg-escuro px-5 py-16 text-white sm:px-8"
      >
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 id="t-onde" className="text-[clamp(40px,6vw,64px)]">
              Passa aqui
            </h2>
            <address className="mt-4 text-xl not-italic">
              {rua}
              <br />
              {bairro}, {cidade} · {uf}
            </address>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={mapa}
                target="_blank"
                rel="noopener"
                className="inline-flex min-h-12 items-center rounded-full bg-white px-6 font-bold text-escuro"
              >
                Como chegar
              </a>
              <a
                href={linkWhatsApp(
                  negocio.whatsapp,
                  `Olá! Vim pelo site da ${negocio.nome}.`,
                )}
                target="_blank"
                rel="noopener"
                className="inline-flex min-h-12 items-center rounded-full border border-white/30 px-6 font-bold"
              >
                WhatsApp {negocio.telefoneExibicao}
              </a>
              {negocio.instagram && (
                <a
                  href={`https://instagram.com/${negocio.instagram}`}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex min-h-12 items-center rounded-full border border-white/30 px-6 font-bold"
                >
                  @{negocio.instagram}
                </a>
              )}
            </div>
          </div>
          <div>
            <h3 className="text-3xl">Horários</h3>
            <dl className="mt-3 divide-y divide-white/10">
              {negocio.horarios.map((h) => (
                <div
                  key={h.dia}
                  className="flex justify-between py-2.5 text-white/85"
                >
                  <dt>{h.rotulo}</dt>
                  <dd className="numeros">{faixaHorario(h)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
