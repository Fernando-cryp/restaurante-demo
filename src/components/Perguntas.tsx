import { negocio } from "@/content/negocio";

export function Perguntas() {
  if (!negocio.faq.length) return null;
  return (
    <section aria-labelledby="t-faq" className="px-5 py-16 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1fr_1.6fr]">
        <h2 id="t-faq" className="text-[clamp(40px,6vw,64px)]">
          Perguntas frequentes
        </h2>
        <div className="divide-y divide-dashed divide-linha border-y border-dashed border-linha">
          {negocio.faq.map((f) => (
            <details key={f.pergunta} className="group py-1">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold [&::-webkit-details-marker]:hidden">
                {f.pergunta}
                <span
                  aria-hidden="true"
                  className="text-2xl text-principal transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="max-w-[60ch] pb-4 text-suave">{f.resposta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
