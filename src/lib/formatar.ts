import type { Horario } from "@/content/tipos";

export const reais = (v: number) =>
  v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const minutos = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

export const faixaHorario = (h: Horario) =>
  h.abre && h.fecha
    ? `${h.abre.replace(":00", "h")} às ${h.fecha.replace(":00", "h")}`
    : "Fechado";

/** Diz se está aberto agora, considerando horários que passam da meia-noite. */
export function statusAgora(horarios: Horario[], agora = new Date()) {
  const dia = agora.getDay();
  const min = agora.getHours() * 60 + agora.getMinutes();
  const hoje = horarios.find((h) => h.dia === dia);
  const ontem = horarios.find((h) => h.dia === (dia + 6) % 7);

  if (
    ontem?.abre &&
    ontem.fecha &&
    minutos(ontem.fecha) <= minutos(ontem.abre)
  ) {
    if (min < minutos(ontem.fecha))
      return { aberto: true, texto: `Aberto agora · até ${ontem.fecha}` };
  }
  if (hoje?.abre && hoje.fecha) {
    const a = minutos(hoje.abre);
    const f = minutos(hoje.fecha);
    const virada = f <= a;
    if (min >= a && (virada || min < f))
      return { aberto: true, texto: `Aberto agora · até ${hoje.fecha}` };
    if (min < a)
      return {
        aberto: false,
        texto: `Fechado agora · abre hoje às ${hoje.abre}`,
      };
  }
  for (let i = 1; i <= 7; i++) {
    const p = horarios.find((h) => h.dia === (dia + i) % 7);
    if (p?.abre)
      return {
        aberto: false,
        texto: `Fechado agora · abre ${i === 1 ? "amanhã" : p.rotulo.toLowerCase()} às ${p.abre}`,
      };
  }
  return { aberto: false, texto: "Fechado" };
}
