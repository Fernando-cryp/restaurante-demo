"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { cardapio } from "@/content/cardapio";
import { negocio } from "@/content/negocio";
import { SELOS, type ItemCardapio, type Selo } from "@/content/tipos";
import { reais } from "@/lib/formatar";
import { buscarItem, subtotal, type LinhaPedido } from "@/lib/pedido";
import { Carrinho } from "./Carrinho";
import { EscolherItem } from "./EscolherItem";
import { FotoItem } from "./FotoItem";
import { Painel } from "./Painel";

const CHAVE = `carrinho-${negocio.whatsapp}`;
const normalizar = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

export function Cardapio() {
  const [linhas, setLinhas] = useState<LinhaPedido[]>([]);
  const [carregado, setCarregado] = useState(false);
  const [mesa, setMesa] = useState("");
  const [escolhendo, setEscolhendo] = useState<ItemCardapio | null>(null);
  const [carrinhoAberto, setCarrinhoAberto] = useState(false);
  const [ativa, setAtiva] = useState(cardapio[0]?.id ?? "");
  const [busca, setBusca] = useState("");
  const [aviso, setAviso] = useState("");
  const [pulo, setPulo] = useState(0);
  const avisoTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    try {
      const salvo = localStorage.getItem(CHAVE);
      const lidas: LinhaPedido[] = salvo ? JSON.parse(salvo) : [];
      // eslint-disable-next-line react-hooks/set-state-in-effect -- leitura única do navegador ao abrir
      setLinhas(lidas.filter((l) => buscarItem(l.itemId)));
    } catch {}
    setMesa(
      new URLSearchParams(window.location.search)
        .get("mesa")
        ?.replace(/\D/g, "") ?? "",
    );
    setCarregado(true);
  }, []);

  useEffect(() => {
    if (!carregado) return;
    try {
      localStorage.setItem(CHAVE, JSON.stringify(linhas));
    } catch {}
  }, [linhas, carregado]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setAtiva(e.target.id)),
      { rootMargin: "-25% 0px -65% 0px" },
    );
    cardapio.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [busca]);

  useEffect(() => {
    // Centraliza a aba ativa rolando só a barra de abas, sem mexer na rolagem da página.
    const aba = document.querySelector<HTMLElement>(`[data-aba="${ativa}"]`);
    const barra = aba?.parentElement;
    if (aba && barra)
      barra.scrollTo({
        left:
          barra.scrollLeft +
          aba.getBoundingClientRect().left -
          barra.getBoundingClientRect().left -
          (barra.clientWidth - aba.clientWidth) / 2,
        behavior: "smooth",
      });
  }, [ativa]);

  const adicionar = useCallback((l: LinhaPedido) => {
    setLinhas((ls) => [...ls, l]);
    setEscolhendo(null);
    setPulo((p) => p + 1);
    setAviso(`${buscarItem(l.itemId)?.nome} entrou no pedido`);
    clearTimeout(avisoTimer.current);
    avisoTimer.current = setTimeout(() => setAviso(""), 2200);
  }, []);

  const rapido = (i: ItemCardapio) =>
    i.aceitaAdicionais
      ? setEscolhendo(i)
      : adicionar({
          itemId: i.id,
          quantidade: 1,
          adicionais: [],
          observacao: "",
        });

  const fecharItem = useCallback(() => setEscolhendo(null), []);
  const fecharCarrinho = useCallback(() => setCarrinhoAberto(false), []);

  const filtrado = useMemo(() => {
    const q = normalizar(busca.trim());
    if (!q) return cardapio;
    return cardapio
      .map((c) => ({
        ...c,
        itens: c.itens.filter((i) =>
          normalizar(`${i.nome} ${i.descricao}`).includes(q),
        ),
      }))
      .filter((c) => c.itens.length);
  }, [busca]);

  const destaques = negocio.destaques
    .map(buscarItem)
    .filter((i): i is ItemCardapio => !!i && !i.indisponivel);
  const selosUsados = (Object.keys(SELOS) as Selo[]).filter((sl) =>
    cardapio.some((c) => c.itens.some((i) => i.selos?.includes(sl))),
  );
  const qtd = linhas.reduce((s, l) => s + l.quantidade, 0);
  const qtdDoItem = (id: string) =>
    linhas.filter((l) => l.itemId === id).reduce((s, l) => s + l.quantidade, 0);

  return (
    <>
      {destaques.length > 0 && (
        <section
          aria-labelledby="t-destaques"
          className="bg-escuro pt-12 pb-12 text-white"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 id="t-destaques" className="text-[clamp(34px,5vw,52px)]">
              Os mais pedidos
            </h2>
          </div>
          <div className="sem-barra mx-auto mt-5 flex max-w-6xl snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:px-8">
            {destaques.map((i, n) => (
              <button
                key={i.id}
                type="button"
                onClick={() => setEscolhendo(i)}
                className="group w-[78%] max-w-[360px] shrink-0 snap-start text-left sm:w-[46%] lg:w-1/3"
              >
                <FotoItem
                  item={i}
                  sizes="(max-width: 640px) 80vw, 360px"
                  priority={n === 0}
                  className="aspect-[4/3] rounded-2xl [&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-105"
                />
                <div className="mt-3 flex items-baseline justify-between gap-3">
                  <h3 className="text-[26px]">{i.nome}</h3>
                  <span className="numeros font-bold whitespace-nowrap text-destaque">
                    {reais(i.preco)}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-sm text-white/70">
                  {i.descricao}
                </p>
              </button>
            ))}
          </div>
        </section>
      )}

      <nav
        aria-label="Categorias do cardápio"
        className="sticky top-0 z-10 border-b border-linha bg-kraft"
      >
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-5 py-3 sm:px-8">
          <div className="sem-barra flex flex-1 gap-1.5 overflow-x-auto">
            {cardapio.map((c) => (
              <a
                key={c.id}
                data-aba={c.id}
                href={`#${c.id}`}
                aria-current={ativa === c.id ? "true" : undefined}
                className={`inline-flex min-h-11 shrink-0 items-center rounded-full px-5 font-medium transition-colors ${
                  ativa === c.id
                    ? "bg-tinta text-kraft"
                    : "text-tinta hover:bg-linha"
                }`}
              >
                {c.nome}
              </a>
            ))}
          </div>
          <label className="relative hidden sm:block">
            <span className="sr-only">Buscar no cardápio</span>
            <input
              type="search"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar no cardápio"
              className="min-h-11 w-56 rounded-full border border-linha bg-papel px-4 text-base"
            />
          </label>
        </div>
      </nav>

      <main id="cardapio" className="px-5 pt-8 pb-28 sm:px-8 sm:pt-12">
        <div className="mx-auto max-w-6xl">
          <label className="mb-8 block sm:hidden">
            <span className="sr-only">Buscar no cardápio</span>
            <input
              type="search"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar no cardápio"
              className="min-h-12 w-full rounded-full border border-linha bg-papel px-5 text-base"
            />
          </label>

          {mesa && (
            <p className="mb-8 rounded-2xl bg-destaque px-5 py-4 font-bold text-escuro">
              Você está na mesa {mesa}. Seu pedido vai direto para a cozinha.
            </p>
          )}

          {filtrado.length === 0 && (
            <p className="py-16 text-center text-suave">
              Nada encontrado para “{busca}”.{" "}
              <button
                type="button"
                onClick={() => setBusca("")}
                className="font-bold text-principal underline"
              >
                Ver o cardápio todo
              </button>
            </p>
          )}

          {filtrado.map((c) => (
            <section
              key={c.id}
              id={c.id}
              aria-labelledby={`t-${c.id}`}
              className="mb-14"
            >
              <h2 id={`t-${c.id}`} className="mb-2 text-[clamp(40px,6vw,64px)]">
                {c.nome}
              </h2>
              {c.observacao && (
                <p className="mb-2 max-w-[60ch] text-suave">{c.observacao}</p>
              )}
              <ul className="grid gap-x-10 md:grid-cols-2">
                {c.itens.map((i) => {
                  const noPedido = qtdDoItem(i.id);
                  return (
                    <li
                      key={i.id}
                      className="border-b border-dashed border-linha"
                    >
                      <div
                        className={`flex gap-4 py-5 ${i.indisponivel ? "opacity-55" : ""}`}
                      >
                        <button
                          type="button"
                          disabled={i.indisponivel}
                          onClick={() => setEscolhendo(i)}
                          className="min-w-0 flex-1 text-left disabled:cursor-not-allowed"
                        >
                          <span className="flex flex-wrap items-center gap-2">
                            <h3 className="text-[25px]">{i.nome}</h3>
                            {i.peso && (
                              <span className="text-sm text-suave">
                                {i.peso}
                              </span>
                            )}
                            {i.novidade && !i.indisponivel && (
                              <span className="rounded-full bg-principal px-2.5 py-0.5 text-xs font-bold text-white">
                                Novidade
                              </span>
                            )}
                            {i.destaque && !i.indisponivel && (
                              <span className="rounded-full bg-destaque px-2.5 py-0.5 text-xs font-bold text-escuro">
                                {i.destaque}
                              </span>
                            )}
                            {i.indisponivel && (
                              <span className="rounded-full bg-linha px-2.5 py-0.5 text-xs font-bold">
                                Esgotado hoje
                              </span>
                            )}
                          </span>
                          <p className="mt-1 line-clamp-2 text-[15px] leading-snug text-suave">
                            {i.descricao}
                          </p>
                          <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                            <span className="numeros text-lg font-bold">
                              {reais(i.preco)}
                            </span>
                            {i.precoAntigo && (
                              <s className="numeros text-sm text-suave">
                                <span className="sr-only">De </span>
                                {reais(i.precoAntigo)}
                              </s>
                            )}
                            {i.selos?.map((sl) => (
                              <abbr
                                key={sl}
                                title={SELOS[sl].nome}
                                className="grid h-6 min-w-6 place-items-center rounded-full border border-tinta/30 px-1.5 text-[11px] font-bold no-underline"
                              >
                                {SELOS[sl].curto}
                              </abbr>
                            ))}
                          </span>
                        </button>
                        <div className="relative shrink-0">
                          <FotoItem
                            item={i}
                            sizes="120px"
                            className="size-[112px] rounded-2xl sm:size-[124px]"
                          />
                          {!i.indisponivel && (
                            <button
                              type="button"
                              onClick={() => rapido(i)}
                              aria-label={`Adicionar ${i.nome}`}
                              className="absolute -right-2 -bottom-2 grid size-11 place-items-center rounded-full border-4 border-kraft bg-principal text-2xl leading-none font-bold text-white"
                            >
                              {noPedido > 0 ? (
                                <span className="text-base">{noPedido}</span>
                              ) : (
                                "+"
                              )}
                            </button>
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
          {selosUsados.length > 0 && (
            <dl className="mb-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-suave">
              {selosUsados.map((sl) => (
                <div key={sl} className="flex items-center gap-2">
                  <dt className="grid h-6 min-w-6 place-items-center rounded-full border border-tinta/30 px-1.5 text-[11px] font-bold text-tinta">
                    {SELOS[sl].curto}
                  </dt>
                  <dd>{SELOS[sl].nome}</dd>
                </div>
              ))}
            </dl>
          )}
          <p className="text-sm text-suave">
            Imagens ilustrativas.
            {negocio.demonstracao &&
              " Site de demonstração: nome, preços e endereço são fictícios. Fotos: Unsplash."}
          </p>
        </div>
      </main>

      <p
        role="status"
        className={`fixed inset-x-0 bottom-24 z-20 mx-auto w-fit rounded-full bg-tinta px-5 py-2.5 text-sm font-medium text-kraft transition-opacity ${
          aviso ? "subir opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {aviso}
      </p>

      {qtd > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-10 p-3 sm:p-5">
          <button
            key={pulo}
            type="button"
            onClick={() => setCarrinhoAberto(true)}
            className="pulo mx-auto flex min-h-14 w-full max-w-md items-center justify-between gap-3 rounded-full bg-principal py-2 pr-6 pl-2 font-bold text-white shadow-[0_12px_32px_-6px_rgba(0,0,0,.45)] sm:mr-0"
          >
            <span className="flex items-center gap-3">
              <span className="numeros grid size-10 place-items-center rounded-full bg-white text-principal">
                {qtd}
              </span>
              Ver pedido
            </span>
            <span className="numeros">{reais(subtotal(linhas))}</span>
          </button>
        </div>
      )}

      <Painel
        aberto={!!escolhendo}
        titulo={escolhendo?.nome ?? ""}
        aoFechar={fecharItem}
        semTitulo
      >
        {escolhendo && (
          <EscolherItem
            key={escolhendo.id}
            item={escolhendo}
            aoAdicionar={adicionar}
          />
        )}
      </Painel>

      <Painel
        aberto={carrinhoAberto}
        titulo="Seu pedido"
        aoFechar={fecharCarrinho}
      >
        <Carrinho
          linhas={linhas}
          mesaInicial={mesa}
          aoRemover={(i) => setLinhas((ls) => ls.filter((_, k) => k !== i))}
          aoMudarQtd={(i, d) =>
            setLinhas((ls) =>
              ls.flatMap((l, k) =>
                k !== i
                  ? [l]
                  : l.quantidade + d < 1
                    ? []
                    : [{ ...l, quantidade: l.quantidade + d }],
              ),
            )
          }
          aoContinuar={fecharCarrinho}
        />
      </Painel>
    </>
  );
}
