"use client";

import { useEffect, useState } from "react";
import type { Horario } from "@/content/tipos";
import { statusAgora } from "@/lib/formatar";

/** Mostra "Aberto agora" ou "Fechado" pelo relógio de quem está vendo o site. */
export function StatusAberto({ horarios }: { horarios: Horario[] }) {
  const [status, setStatus] = useState<{
    aberto: boolean;
    texto: string;
  } | null>(null);

  useEffect(() => {
    const atualizar = () => setStatus(statusAgora(horarios));
    atualizar();
    const t = setInterval(atualizar, 60_000);
    return () => clearInterval(t);
  }, [horarios]);

  return (
    <p className="mb-5 inline-flex min-h-9 items-center gap-2 rounded-full bg-black/35 px-4 text-sm font-medium backdrop-blur-sm">
      <span
        aria-hidden="true"
        className={`size-2.5 rounded-full ${status?.aberto ? "bg-green-400 shadow-[0_0_0_4px_rgba(74,222,128,.25)]" : status ? "bg-red-400" : "bg-white/40"}`}
      />
      {status?.texto ?? "Confira nossos horários"}
    </p>
  );
}
