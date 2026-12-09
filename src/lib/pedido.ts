import { adicionais, cardapio } from "@/content/cardapio";
import type { ItemCardapio, Negocio } from "@/content/tipos";
import { reais } from "./formatar";

export type LinhaPedido = {
  itemId: string;
  quantidade: number;
  adicionais: string[];
  observacao: string;
};

export type ModoEntrega = "entrega" | "retirada" | "mesa";

export type DadosCliente = {
  nome: string;
  endereco: string;
  pagamento: string;
  troco: string;
  mesa: string;
};

const todosItens = cardapio.flatMap((c) => c.itens);

export const buscarItem = (id: string): ItemCardapio | undefined =>
  todosItens.find((i) => i.id === id);

export const buscarAdicional = (id: string) =>
  adicionais.find((a) => a.id === id);

export function valorLinha(l: LinhaPedido): number {
  const item = buscarItem(l.itemId);
  if (!item) return 0;
  const extra = l.adicionais.reduce(
    (s, id) => s + (buscarAdicional(id)?.preco ?? 0),
    0,
  );
  return (item.preco + extra) * l.quantidade;
}

export const subtotal = (linhas: LinhaPedido[]) =>
  linhas.reduce((s, l) => s + valorLinha(l), 0);

export const total = (linhas: LinhaPedido[], modo: ModoEntrega, taxa: number) =>
  subtotal(linhas) + (modo === "entrega" && linhas.length ? taxa : 0);

/** Valida os dados antes de enviar. Devolve a mensagem de erro ou null. */
export function validar(modo: ModoEntrega, d: DadosCliente): string | null {
  if (!d.nome.trim()) return "Informe seu nome.";
  if (modo === "entrega" && !d.endereco.trim())
    return "Informe o endereço de entrega.";
  if (modo === "mesa" && !d.mesa.trim()) return "Informe o número da mesa.";
  return null;
}

/** Texto do pedido que vai para o WhatsApp do restaurante. */
export function mensagemPedido(
  negocio: Negocio,
  linhas: LinhaPedido[],
  modo: ModoEntrega,
  d: DadosCliente,
): string {
  const itens = linhas.map((l) => {
    const item = buscarItem(l.itemId);
    let t = `${l.quantidade}x ${item?.nome ?? l.itemId} – ${reais(valorLinha(l))}`;
    if (l.adicionais.length)
      t += `\n   + ${l.adicionais.map((a) => buscarAdicional(a)?.nome ?? a).join(", ")}`;
    if (l.observacao) t += `\n   Obs.: ${l.observacao}`;
    return t;
  });

  const destino =
    modo === "entrega"
      ? `Entrega em: ${d.endereco.trim()}`
      : modo === "retirada"
        ? "Vou retirar no balcão"
        : `Mesa: ${d.mesa.trim()}`;

  const partes = [
    `*Novo pedido – ${negocio.nome}*`,
    "",
    ...itens,
    "",
    modo === "entrega"
      ? `Taxa de entrega: ${reais(negocio.taxaEntrega)}`
      : null,
    `*Total: ${reais(total(linhas, modo, negocio.taxaEntrega))}*`,
    "",
    `Nome: ${d.nome.trim()}`,
    destino,
    modo !== "mesa"
      ? `Pagamento: ${d.pagamento}${d.pagamento === "Dinheiro" && d.troco ? ` (troco para ${d.troco})` : ""}`
      : null,
  ];
  return partes.filter((p) => p !== null).join("\n");
}
