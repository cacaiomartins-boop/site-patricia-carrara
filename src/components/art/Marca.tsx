// Logo: uma pequena constelação de quatro pontos (a estrela maior é o sol).
export function Marca({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <path
        d="M7 30 L16 17 L26 24 L33 9"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="7" cy="30" r="2.4" fill="currentColor" />
      <circle cx="16" cy="17" r="2.4" fill="currentColor" />
      <circle cx="26" cy="24" r="2.4" fill="currentColor" />
      <circle cx="33" cy="9" r="4.4" fill="var(--color-sol)" />
    </svg>
  );
}

// Anel de texto que gira devagar (selo da capa).
export function Selo({ texto, className = "" }: { texto: string; className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true" focusable="false">
      <defs>
        <path id="selo-circulo" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
      </defs>
      <g className="gira">
        <text fill="currentColor" fontSize="9.6" fontWeight="600" letterSpacing="2.4" fontFamily="var(--font-sans)">
          <textPath href="#selo-circulo">{texto.repeat(2)}</textPath>
        </text>
      </g>
      <circle cx="60" cy="60" r="7" fill="var(--color-sol)" />
    </svg>
  );
}

// Fio com pontos e uma estrela: separa e enfeita blocos.
export function Trilha({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 40" className={className} aria-hidden="true" focusable="false" data-desenho="">
      <path className="traco" d="M4 28 C50 6 90 6 130 22 S210 38 250 18 S300 8 314 14" />
      <circle className="preenche" cx="314" cy="14" r="6" fill="var(--color-sol)" />
    </svg>
  );
}
