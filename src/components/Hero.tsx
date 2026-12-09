import Image from "next/image";
import { negocio } from "@/content/negocio";
import { reais } from "@/lib/formatar";
import { StatusAberto } from "./StatusAberto";

export function Hero() {
  return (
    <header className="relative isolate flex min-h-[88svh] flex-col overflow-hidden bg-escuro text-white md:min-h-[720px]">
      <Image
        src={negocio.fotoCapa}
        alt={`Hambúrguer da ${negocio.nome}`}
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-[60%_center]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(20,16,13,.55)_0%,rgba(20,16,13,.1)_30%,rgba(20,16,13,.85)_72%,rgba(20,16,13,.97)_100%)] md:bg-[linear-gradient(90deg,rgba(20,16,13,.96)_0%,rgba(20,16,13,.8)_38%,rgba(20,16,13,.1)_75%)]"
      />

      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 pt-5 sm:px-8">
        <span className="font-display text-2xl font-black tracking-wide uppercase">
          {negocio.nome}
        </span>
        <nav aria-label="Principal" className="flex items-center gap-1">
          <ul className="mr-2 hidden items-center gap-1 text-sm font-medium md:flex">
            {[
              ["#cardapio", "Cardápio"],
              ...(negocio.promocoes.length
                ? [["#promocoes", "Promoções"]]
                : []),
              ...(negocio.historia ? [["#historia", "Nossa história"]] : []),
              ["#onde", "Onde estamos"],
            ].map(([href, rotulo]) => (
              <li key={href}>
                <a
                  href={href}
                  className="inline-flex min-h-11 items-center rounded-full px-4 hover:bg-white/10"
                >
                  {rotulo}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#cardapio"
            className="inline-flex min-h-11 items-center rounded-full bg-white px-5 text-sm font-bold text-escuro"
          >
            Pedir agora
          </a>
        </nav>
      </div>

      <div className="mx-auto mt-auto w-full max-w-6xl px-5 pb-10 sm:px-8 md:mt-0 md:flex md:flex-1 md:items-center md:py-16">
        <div className="max-w-xl">
          <StatusAberto horarios={negocio.horarios} />
          <h1 className="text-[clamp(52px,9vw,104px)] text-white">
            {negocio.chamada}
          </h1>
          <p className="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-white/85">
            {negocio.descricao}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#cardapio"
              className="inline-flex min-h-13 items-center rounded-full bg-principal px-7 text-[17px] font-bold text-white shadow-[0_10px_30px_-8px_var(--cor-principal)]"
            >
              Montar meu pedido
            </a>
            <a
              href="#onde"
              className="inline-flex min-h-13 items-center rounded-full px-5 font-bold text-white/90 underline-offset-4 hover:underline"
            >
              Onde estamos
            </a>
          </div>
          <dl className="mt-8 grid max-w-md grid-cols-3 gap-4 border-t border-white/15 pt-5 text-sm">
            <div>
              <dt className="text-white/60">Entrega</dt>
              <dd className="font-bold">{negocio.tempoEntrega}</dd>
            </div>
            <div>
              <dt className="text-white/60">Taxa</dt>
              <dd className="font-bold">{reais(negocio.taxaEntrega)}</dd>
            </div>
            <div>
              <dt className="text-white/60">Pagamento</dt>
              <dd className="font-bold">{negocio.pagamentos.join(", ")}</dd>
            </div>
          </dl>
        </div>
      </div>
    </header>
  );
}
