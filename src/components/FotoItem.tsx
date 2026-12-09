import Image from "next/image";
import type { ItemCardapio } from "@/content/tipos";
import { IlustracaoItem } from "./IlustracaoItem";

type Props = {
  item: ItemCardapio;
  sizes: string;
  className?: string;
  priority?: boolean;
};

/** Foto do item, ou ilustração quando o cliente ainda não mandou foto. */
export function FotoItem({ item, sizes, className = "", priority }: Props) {
  return (
    <div className={`relative overflow-hidden bg-escuro ${className}`}>
      {item.foto ? (
        <Image
          src={item.foto}
          alt={item.nome}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <div className="grid size-full place-items-center">
          <IlustracaoItem tipo={item.ilustracao ?? "burger"} />
        </div>
      )}
    </div>
  );
}
