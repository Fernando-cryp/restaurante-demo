import Image from "next/image";
import { negocio } from "@/content/negocio";

export function Historia() {
  const h = negocio.historia;
  if (!h) return null;
  return (
    <section
      id="historia"
      aria-labelledby="t-historia"
      className="px-5 py-16 sm:px-8 md:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-escuro md:order-last">
          <Image
            src={h.foto}
            alt={`Cozinha da ${negocio.nome}`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <p className="font-medium text-principal">Nossa história</p>
          <h2 id="t-historia" className="mt-2 text-[clamp(44px,6.5vw,76px)]">
            {h.titulo}
          </h2>
          {h.paragrafos.map((t) => (
            <p
              key={t}
              className="mt-5 max-w-[48ch] text-lg leading-relaxed text-suave"
            >
              {t}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
