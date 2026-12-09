"use client";

import { useState } from "react";
import { adicionais } from "@/content/cardapio";
import type { ItemCardapio } from "@/content/tipos";
import { reais } from "@/lib/formatar";
import { valorLinha, type LinhaPedido } from "@/lib/pedido";
import { FotoItem } from "./FotoItem";

type Props = {
  item: ItemCardapio;
  aoAdicionar: (linha: LinhaPedido) => void;
};

export function EscolherItem({ item, aoAdicionar }: Props) {
  const [linha, setLinha] = useState<LinhaPedido>({
    itemId: item.id,
    quantidade: 1,
    adicionais: [],
    observacao: "",
  });

  const alternar = (id: string) =>
    setLinha((l) => ({
      ...l,
      adicionais: l.adicionais.includes(id)
        ? l.adicionais.filter((a) => a !== id)
        : [...l.adicionais, id],
    }));

  const mudarQtd = (d: number) =>
    setLinha((l) => ({ ...l, quantidade: Math.max(1, l.quantidade + d) }));

  return (
    <div className="flex min-h-full flex-col">
      <FotoItem
        item={item}
        sizes="(max-width: 768px) 100vw, 480px"
        className="aspect-[4/3] w-full md:aspect-[5/4]"
      />

      <div className="flex-1 px-5 pt-5 pb-4">
        <h2 className="text-[40px]">{item.nome}</h2>
        <p className="mt-2 text-suave">{item.descricao}</p>
        <p className="numeros mt-3 text-xl font-bold">{reais(item.preco)}</p>

        {item.aceitaAdicionais && (
          <fieldset className="mt-6">
            <legend className="font-display text-2xl font-extrabold">
              Turbine seu lanche
            </legend>
            <p className="text-sm text-suave">
              Opcional. Escolha quantos quiser.
            </p>
            <div className="mt-2 divide-y divide-dashed divide-linha">
              {adicionais.map((a) => {
                const marcado = linha.adicionais.includes(a.id);
                return (
                  <label
                    key={a.id}
                    className="flex min-h-14 cursor-pointer items-center gap-3 py-2"
                  >
                    <input
                      type="checkbox"
                      checked={marcado}
                      onChange={() => alternar(a.id)}
                      className="size-6 accent-principal"
                    />
                    <span className="flex-1">{a.nome}</span>
                    <span className="numeros font-bold whitespace-nowrap text-suave">
                      + {reais(a.preco)}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}

        <label className="mt-6 flex flex-col gap-1.5">
          <span className="font-display text-2xl font-extrabold">
            Alguma observação?
          </span>
          <textarea
            rows={2}
            value={linha.observacao}
            onChange={(e) =>
              setLinha((l) => ({ ...l, observacao: e.target.value }))
            }
            placeholder="Ex.: sem cebola, carne ao ponto"
            className="rounded-2xl border border-linha bg-papel p-3.5 text-base"
          />
        </label>
      </div>

      <div className="sticky bottom-0 flex items-center gap-3 border-t border-linha bg-kraft px-5 py-4">
        <div className="flex items-center rounded-full border border-linha bg-papel">
          <button
            type="button"
            onClick={() => mudarQtd(-1)}
            aria-label="Diminuir quantidade"
            disabled={linha.quantidade === 1}
            className="size-12 rounded-full text-2xl disabled:opacity-35"
          >
            −
          </button>
          <strong
            aria-live="polite"
            className="numeros w-6 text-center text-lg"
          >
            {linha.quantidade}
          </strong>
          <button
            type="button"
            onClick={() => mudarQtd(1)}
            aria-label="Aumentar quantidade"
            className="size-12 rounded-full text-2xl"
          >
            +
          </button>
        </div>
        <button
          type="button"
          onClick={() =>
            aoAdicionar({ ...linha, observacao: linha.observacao.trim() })
          }
          className="flex min-h-12 flex-1 items-center justify-between gap-2 rounded-full bg-principal px-6 font-bold text-white"
        >
          <span>Adicionar</span>
          <span className="numeros">{reais(valorLinha(linha))}</span>
        </button>
      </div>
    </div>
  );
}
