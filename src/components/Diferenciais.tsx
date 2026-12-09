import { negocio } from "@/content/negocio";

/** Faixa que corre abaixo da capa com os diferenciais da casa. */
export function Diferenciais() {
  if (!negocio.diferenciais.length) return null;
  const lista = (oculta?: boolean) => (
    <ul aria-hidden={oculta} className="flex shrink-0 items-center gap-8 pr-8">
      {negocio.diferenciais.map((d) => (
        <li key={d} className="flex items-center gap-8 whitespace-nowrap">
          <span className="font-display text-2xl font-extrabold">{d}</span>
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-escuro/40"
          />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="overflow-hidden bg-destaque py-4 text-escuro">
      <div className="faixa flex w-max">
        {lista()}
        {lista(true)}
      </div>
    </div>
  );
}
