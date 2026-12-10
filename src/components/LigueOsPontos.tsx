import { useRef, useState } from "react";

// Mini jogo: tocar nas estrelas em ordem. Sem tempo, sem nota e sem punição.
const PONTOS: ReadonlyArray<readonly [number, number]> = [
  [52, 198],
  [112, 122],
  [172, 188],
  [224, 78],
  [284, 150],
  [336, 62],
  [352, 208],
];

export function LigueOsPontos({ className = "" }: { className?: string }) {
  const [proxima, setProxima] = useState(0);
  const [erro, setErro] = useState<number | null>(null);
  const temporizador = useRef<number | undefined>(undefined);
  const pronto = proxima >= PONTOS.length;

  const tocar = (i: number) => {
    if (pronto) return;
    if (i === proxima) {
      setProxima(i + 1);
      return;
    }
    setErro(i);
    window.clearTimeout(temporizador.current);
    temporizador.current = window.setTimeout(() => setErro(null), 350);
  };

  return (
    <div className={className}>
      <svg viewBox="0 0 400 260" className="h-auto w-full" role="group" aria-label="Estrelas numeradas de 1 a 7">
        {PONTOS.slice(1).map(([x, y], i) => (
          <path
            key={i}
            pathLength={1}
            className={`traco fio-ponto text-mar ${i < proxima - 1 ? "ligado" : ""}`}
            d={`M${PONTOS[i][0]} ${PONTOS[i][1]} L${x} ${y}`}
          />
        ))}
        {PONTOS.map(([x, y], i) => {
          const feita = i < proxima;
          const ehProxima = i === proxima;
          return (
            <g
              key={i}
              role="button"
              tabIndex={0}
              aria-label={`Estrela ${i + 1}${feita ? ", já ligada" : ""}`}
              onClick={() => tocar(i)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  tocar(i);
                }
              }}
              className={`cursor-pointer outline-none [&:focus-visible>circle:first-child]:stroke-ambar [&:focus-visible>circle:first-child]:stroke-2 ${erro === i ? "tremer" : ""}`}
            >
              <circle cx={x} cy={y} r="24" fill="transparent" stroke="transparent" />
              <circle
                cx={x}
                cy={y}
                r={ehProxima ? 17 : 15}
                fill={feita ? "var(--color-sol)" : "var(--color-creme)"}
                stroke={feita ? "var(--color-sol)" : ehProxima ? "var(--color-ambar)" : "var(--color-maresia)"}
                strokeWidth="1.6"
                className="transition-all duration-300"
              />
              <text
                x={x}
                y={y + 5}
                textAnchor="middle"
                fontSize="14"
                fontWeight="700"
                fill={feita ? "var(--color-noite)" : "var(--color-petroleo)"}
                fontFamily="var(--font-sans)"
                pointerEvents="none"
              >
                {i + 1}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="mt-2 flex min-h-[44px] items-center justify-between gap-4" aria-live="polite">
        <p className="text-[15px] text-suave">
          {pronto ? "Pronto! Você ligou todas as estrelas." : `Toque na estrela ${proxima + 1}.`}
        </p>
        {proxima > 0 && (
          <button
            type="button"
            onClick={() => setProxima(0)}
            className="text-[14px] font-semibold text-petroleo underline underline-offset-4"
          >
            {pronto ? "Jogar de novo" : "Recomeçar"}
          </button>
        )}
      </div>
    </div>
  );
}
