// Seis estrelas ligadas por cinco fios. Usada na abertura e na seção "Talvez você se reconheça".
export const PONTOS: ReadonlyArray<readonly [number, number]> = [
  [36, 166],
  [104, 108],
  [92, 38],
  [182, 74],
  [238, 136],
  [304, 54],
];

export function Constelacao({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 340 200" className={className} aria-hidden="true" focusable="false">
      {PONTOS.slice(1).map(([x, y], i) => (
        <path key={`f${i}`} className="traco fio" d={`M${PONTOS[i][0]} ${PONTOS[i][1]} L${x} ${y}`} />
      ))}
      {PONTOS.map(([x, y], i) => (
        <g key={`e${i}`} className="estrela">
          <circle cx={x} cy={y} r={i === 5 ? 20 : 15} fill="var(--color-sol)" opacity="0.2" />
          <circle cx={x} cy={y} r={i === 5 ? 8 : 5.5} fill={i === 5 ? "var(--color-sol)" : "currentColor"} />
        </g>
      ))}
    </svg>
  );
}
