import type { Ilustracao } from "@/content/tipos";

/** Ilustração usada quando o item ainda não tem foto real. */
export function IlustracaoItem({ tipo }: { tipo: Ilustracao }) {
  return (
    <svg viewBox="0 0 120 90" aria-hidden="true" className="h-auto w-3/5">
      <ellipse cx="60" cy="84" rx="46" ry="5" fill="#000" opacity=".3" />
      {tipo === "burger" && (
        <>
          <path d="M14 66Q60 82 106 66L102 76Q60 90 18 76Z" fill="#b9661f" />
          <rect x="12" y="52" width="96" height="14" rx="7" fill="#4a2616" />
          <path
            d="M12 48Q24 60 36 50Q48 60 60 50Q72 60 84 50Q96 60 108 48V54H12Z"
            fill="#f2b630"
          />
          <path d="M10 44Q30 38 60 46Q90 38 110 44V50H10Z" fill="#55a83a" />
          <path
            d="M14 42Q16 10 60 8Q104 10 106 42Q60 50 14 42Z"
            fill="#e3933a"
          />
        </>
      )}
      {tipo === "combo" && (
        <>
          <path d="M78 30H106L100 82H84Z" fill="#e8541c" />
          <rect x="76" y="24" width="32" height="8" rx="3" fill="#fff" />
          <path d="M90 24L96 6" stroke="#fff" strokeWidth="3" />
          <path d="M8 70Q40 82 72 70L70 78Q40 88 10 78Z" fill="#b9661f" />
          <rect x="8" y="58" width="64" height="12" rx="6" fill="#4a2616" />
          <path d="M8 54Q40 62 72 54V60H8Z" fill="#f2b630" />
          <path
            d="M10 52Q12 26 40 24Q68 26 70 52Q40 58 10 52Z"
            fill="#e3933a"
          />
        </>
      )}
      {tipo === "porcao" && (
        <>
          <g fill="#f2c14e">
            <rect
              x="36"
              y="14"
              width="8"
              height="44"
              rx="2"
              transform="rotate(-10 40 36)"
            />
            <rect x="50" y="8" width="8" height="50" rx="2" />
            <rect
              x="64"
              y="12"
              width="8"
              height="46"
              rx="2"
              transform="rotate(8 68 35)"
            />
            <rect
              x="76"
              y="18"
              width="8"
              height="40"
              rx="2"
              transform="rotate(16 80 38)"
            />
            <rect
              x="44"
              y="18"
              width="8"
              height="40"
              rx="2"
              transform="rotate(4 48 38)"
            />
          </g>
          <path d="M30 40H90L82 82H38Z" fill="#e8541c" />
          <path
            d="M42 54Q60 64 78 54"
            stroke="#fff"
            strokeWidth="4"
            fill="none"
          />
        </>
      )}
      {tipo === "bebida" && (
        <>
          <path d="M40 24H80L74 82H46Z" fill="#f6eee3" />
          <path d="M42 40H78L74 82H46Z" fill="#c9773a" />
          <rect x="36" y="18" width="48" height="8" rx="4" fill="#e8541c" />
          <path d="M64 18L72 0" stroke="#f2b630" strokeWidth="4" />
        </>
      )}
    </svg>
  );
}
