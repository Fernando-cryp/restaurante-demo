"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Props = {
  aberto: boolean;
  titulo: string;
  aoFechar: () => void;
  /** Esconde o título visível (o conteúdo mostra o próprio). */
  semTitulo?: boolean;
  children: ReactNode;
};

/** Gaveta lateral no computador e folha de baixo para cima no celular. */
export function Painel({
  aberto,
  titulo,
  aoFechar,
  semTitulo,
  children,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!aberto) return;
    const anterior = document.activeElement as HTMLElement | null;
    ref.current?.querySelector<HTMLElement>("[data-fechar]")?.focus();
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && aoFechar();
    document.addEventListener("keydown", tecla);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", tecla);
      document.body.style.overflow = "";
      anterior?.focus();
    };
  }, [aberto, aoFechar]);

  if (!aberto) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-30 bg-black/60 backdrop-blur-[2px]"
        onClick={aoFechar}
        aria-hidden="true"
      />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={titulo}
        className="subir fixed inset-x-0 bottom-0 z-40 flex max-h-[94svh] flex-col overflow-auto rounded-t-3xl bg-kraft text-tinta md:inset-x-auto md:top-0 md:right-0 md:max-h-none md:w-[480px] md:rounded-none"
      >
        <div
          className={`flex items-center justify-between gap-3 px-5 pt-5 ${semTitulo ? "absolute inset-x-0 top-0 z-10" : ""}`}
        >
          {!semTitulo && <h2 className="text-4xl">{titulo}</h2>}
          <button
            type="button"
            data-fechar
            onClick={aoFechar}
            aria-label="Fechar"
            className="ml-auto grid size-11 shrink-0 place-items-center rounded-full bg-papel text-lg shadow-md"
          >
            ✕
          </button>
        </div>
        <div className={semTitulo ? "" : "px-5 pt-3 pb-6"}>{children}</div>
      </div>
    </>
  );
}
