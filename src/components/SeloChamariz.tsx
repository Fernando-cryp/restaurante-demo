/** Assinatura da agência no rodapé de cada site entregue. */
export function SeloChamariz() {
  return (
    <a
      href="https://chamarizvirtual.com.br"
      target="_blank"
      rel="noopener"
      className="inline-flex min-h-11 items-center gap-2 text-white/70 hover:text-white"
    >
      Site feito pela
      <svg viewBox="12 20 82 70" aria-hidden="true" className="h-5 w-auto">
        <path
          d="M65.42,31.24 A27,27 0 1 0 65.42,68.76"
          fill="none"
          stroke="#F5F3EE"
          strokeWidth="17"
          strokeLinecap="round"
        />
        <path
          d="M18.91,59.09 L37.91,75.09 L15.00,86.00 Z"
          fill="#F5F3EE"
          stroke="#F5F3EE"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <circle cx="84" cy="50" r="8.5" fill="#C6F432" />
      </svg>
      <span className="font-bold text-white">Chamariz</span>
    </a>
  );
}
