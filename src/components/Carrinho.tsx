"use client";

import { useState } from "react";
import { negocio } from "@/content/negocio";
import { reais } from "@/lib/formatar";
import {
  buscarAdicional,
  buscarItem,
  mensagemPedido,
  subtotal,
  total,
  validar,
  valorLinha,
  type DadosCliente,
  type LinhaPedido,
  type ModoEntrega,
} from "@/lib/pedido";
import { linkWhatsApp } from "@/lib/whatsapp";

type Props = {
  linhas: LinhaPedido[];
  mesaInicial: string;
  aoRemover: (indice: number) => void;
  aoMudarQtd: (indice: number, delta: number) => void;
  aoContinuar: () => void;
};

const MODOS: { id: ModoEntrega; rotulo: string }[] = [
  { id: "entrega", rotulo: "Entrega" },
  { id: "retirada", rotulo: "Retirar" },
  { id: "mesa", rotulo: "Na mesa" },
];

const campo =
  "min-h-12 rounded-2xl border border-linha bg-papel px-4 py-3 text-base";
const rotulo = "mt-4 flex flex-col gap-1.5 text-sm font-medium";

export function Carrinho({
  linhas,
  mesaInicial,
  aoRemover,
  aoMudarQtd,
  aoContinuar,
}: Props) {
  const [modo, setModo] = useState<ModoEntrega>(
    mesaInicial ? "mesa" : "entrega",
  );
  const [dados, setDados] = useState<DadosCliente>({
    nome: "",
    endereco: "",
    pagamento: negocio.pagamentos[0] ?? "",
    troco: "",
    mesa: mesaInicial,
  });
  const [erro, setErro] = useState("");

  const mudar = (k: keyof DadosCliente) => (e: { target: { value: string } }) =>
    setDados((d) => ({ ...d, [k]: e.target.value }));

  if (!linhas.length) {
    return (
      <div className="py-12 text-center">
        <p className="text-suave">Sua comanda está vazia.</p>
        <button
          type="button"
          onClick={aoContinuar}
          className="mt-4 min-h-12 rounded-full bg-tinta px-6 font-bold text-kraft"
        >
          Ver o cardápio
        </button>
      </div>
    );
  }

  const enviar = () => {
    const problema = validar(modo, dados);
    setErro(problema ?? "");
    if (problema) return;
    window.open(
      linkWhatsApp(
        negocio.whatsapp,
        mensagemPedido(negocio, linhas, modo, dados),
      ),
      "_blank",
      "noopener",
    );
  };

  return (
    <>
      <div className="comanda rounded-t-2xl bg-papel px-5 pt-5">
        <div className="flex items-baseline justify-between border-b-2 border-dashed border-linha pb-3">
          <span className="font-display text-xl font-black uppercase">
            {negocio.nome}
          </span>
          <span className="text-sm text-suave">Comanda</span>
        </div>

        <ul className="divide-y divide-dashed divide-linha">
          {linhas.map((l, i) => {
            const item = buscarItem(l.itemId);
            return (
              <li key={`${l.itemId}-${i}`} className="py-4">
                <div className="flex justify-between gap-3">
                  <strong className="text-[17px]">{item?.nome}</strong>
                  <span className="numeros font-bold whitespace-nowrap">
                    {reais(valorLinha(l))}
                  </span>
                </div>
                {l.adicionais.length > 0 && (
                  <p className="text-sm text-suave">
                    +{" "}
                    {l.adicionais
                      .map((a) => buscarAdicional(a)?.nome)
                      .join(", ")}
                  </p>
                )}
                {l.observacao && (
                  <p className="text-sm text-suave">Obs.: {l.observacao}</p>
                )}
                <div className="mt-2 flex items-center gap-3">
                  <div className="flex items-center rounded-full border border-linha">
                    <button
                      type="button"
                      onClick={() => aoMudarQtd(i, -1)}
                      aria-label={`Diminuir ${item?.nome}`}
                      className="size-11 rounded-full text-xl"
                    >
                      −
                    </button>
                    <span className="numeros w-5 text-center font-bold">
                      {l.quantidade}
                    </span>
                    <button
                      type="button"
                      onClick={() => aoMudarQtd(i, 1)}
                      aria-label={`Aumentar ${item?.nome}`}
                      className="size-11 rounded-full text-xl"
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => aoRemover(i)}
                    className="min-h-11 text-sm text-suave underline"
                  >
                    Remover
                  </button>
                </div>
              </li>
            );
          })}
        </ul>

        <dl className="numeros space-y-1 border-t-2 border-dashed border-linha pt-3 text-[15px]">
          <div className="flex justify-between">
            <dt className="text-suave">Subtotal</dt>
            <dd>{reais(subtotal(linhas))}</dd>
          </div>
          {modo === "entrega" && (
            <div className="flex justify-between">
              <dt className="text-suave">Taxa de entrega</dt>
              <dd>{reais(negocio.taxaEntrega)}</dd>
            </div>
          )}
          <div className="flex justify-between pt-1 text-xl font-bold">
            <dt>Total</dt>
            <dd>{reais(total(linhas, modo, negocio.taxaEntrega))}</dd>
          </div>
        </dl>
      </div>

      <button
        type="button"
        onClick={aoContinuar}
        className="mt-3 min-h-11 font-bold text-principal"
      >
        + Adicionar mais itens
      </button>

      <fieldset className="mt-5">
        <legend className="font-display text-2xl font-extrabold">
          Como você quer receber?
        </legend>
        <div className="mt-2 grid grid-cols-3 gap-1 rounded-full bg-linha/60 p-1">
          {MODOS.map((m) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={modo === m.id}
              onClick={() => setModo(m.id)}
              className={`min-h-11 rounded-full font-medium transition-colors ${modo === m.id ? "bg-tinta text-kraft" : ""}`}
            >
              {m.rotulo}
            </button>
          ))}
        </div>
      </fieldset>

      <label className={rotulo}>
        Seu nome
        <input
          type="text"
          autoComplete="name"
          value={dados.nome}
          onChange={mudar("nome")}
          className={campo}
        />
      </label>

      {modo === "entrega" && (
        <label className={rotulo}>
          Endereço de entrega
          <textarea
            rows={2}
            autoComplete="street-address"
            value={dados.endereco}
            onChange={mudar("endereco")}
            placeholder="Rua, número, bairro e ponto de referência"
            className={campo}
          />
        </label>
      )}

      {modo === "mesa" && (
        <label className={rotulo}>
          Número da mesa
          <input
            type="number"
            min={1}
            inputMode="numeric"
            value={dados.mesa}
            onChange={mudar("mesa")}
            className={campo}
          />
        </label>
      )}

      {modo !== "mesa" && (
        <fieldset className="mt-4">
          <legend className="text-sm font-medium">
            Pagamento na {modo === "entrega" ? "entrega" : "retirada"}
          </legend>
          <div className="mt-1.5 flex flex-wrap gap-2">
            {negocio.pagamentos.map((p) => (
              <button
                key={p}
                type="button"
                aria-pressed={dados.pagamento === p}
                onClick={() => setDados((d) => ({ ...d, pagamento: p }))}
                className={`min-h-11 rounded-full border px-5 ${dados.pagamento === p ? "border-tinta bg-tinta text-kraft" : "border-linha bg-papel"}`}
              >
                {p}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      {modo !== "mesa" && dados.pagamento === "Dinheiro" && (
        <label className={rotulo}>
          Troco para quanto?
          <input
            type="text"
            inputMode="decimal"
            placeholder="Ex.: 100"
            value={dados.troco}
            onChange={mudar("troco")}
            className={campo}
          />
        </label>
      )}

      <p role="alert" className="mt-3 min-h-5 text-sm font-medium text-red-700">
        {erro}
      </p>

      <div className="sticky bottom-0 -mx-5 mt-2 bg-kraft px-5 pt-2 pb-5">
        <button
          type="button"
          onClick={enviar}
          className="flex min-h-14 w-full items-center justify-center gap-2.5 rounded-full bg-[#1fa855] text-[17px] font-bold text-white"
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="size-6 fill-current"
          >
            <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3a.5.5 0 0 0 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3Z" />
          </svg>
          Enviar pedido no WhatsApp
        </button>
        <p className="mt-2 text-center text-sm text-suave">
          O WhatsApp abre com o pedido escrito. É só tocar em enviar.
        </p>
      </div>
    </>
  );
}
