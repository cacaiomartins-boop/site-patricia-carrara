import type { DesenhoNome } from "../../data/clinic";

// Desenhos de traço fino (viewBox 120x120). Use data-desenho para riscar ao rolar.
function Conteudo({ nome }: { nome: DesenhoNome }) {
  switch (nome) {
    case "constelacao":
      return (
        <>
          <path className="traco" d="M20 92 L44 56 L72 72 L96 30" />
          <path className="traco" d="M72 72 L98 98" />
          <circle className="traco" cx="20" cy="92" r="4.5" />
          <circle className="traco" cx="44" cy="56" r="4.5" />
          <circle className="traco" cx="72" cy="72" r="4.5" />
          <circle className="traco" cx="98" cy="98" r="4.5" />
          <circle className="preenche" cx="96" cy="30" r="7" fill="var(--color-sol)" />
        </>
      );
    case "ondas":
      return (
        <>
          <path className="traco" d="M10 44 q12.5 -16 25 0 t25 0 t25 0 t25 0" />
          <path className="traco" d="M10 66 q12.5 -16 25 0 t25 0 t25 0 t25 0" />
          <path className="traco" d="M10 88 q12.5 -16 25 0 t25 0 t25 0 t25 0" />
          <circle className="preenche" cx="92" cy="24" r="7" fill="var(--color-sol)" />
        </>
      );
    case "lua":
      return (
        <>
          <path className="traco" d="M72 18 A42 42 0 1 0 102 78 A33 33 0 0 1 72 18 Z" />
          <path className="traco" d="M92 26 v10 M87 31 h10" />
          <circle className="preenche" cx="100" cy="52" r="4" fill="var(--color-sol)" />
        </>
      );
    case "dois":
      return (
        <>
          <circle className="traco" cx="40" cy="40" r="14" />
          <circle className="traco" cx="80" cy="40" r="14" />
          <path className="traco" d="M12 100 c0 -26 56 -26 56 0" />
          <path className="traco" d="M52 100 c0 -26 56 -26 56 0" />
          <circle className="preenche" cx="60" cy="18" r="5" fill="var(--color-sol)" />
        </>
      );
    case "sol":
      return (
        <>
          <circle className="preenche" cx="60" cy="60" r="17" fill="var(--color-sol)" />
          <path
            className="traco"
            d="M60 28 V14 M60 92 V106 M28 60 H14 M92 60 H106 M37 37 L27 27 M83 83 L93 93 M83 37 L93 27 M37 83 L27 93"
          />
        </>
      );
    case "pipa":
      return (
        <>
          <path className="traco" d="M60 10 L90 46 L60 86 L30 46 Z" />
          <path className="traco" d="M60 10 V86 M30 46 H90" />
          <path className="traco" d="M60 86 c-14 8 14 14 0 22 c-8 5 -2 9 4 12" />
          <circle className="preenche" cx="50" cy="104" r="4" fill="var(--color-sol)" />
        </>
      );
    case "pedras":
      return (
        <>
          <ellipse className="traco" cx="60" cy="92" rx="36" ry="12" />
          <ellipse className="traco" cx="60" cy="66" rx="25" ry="10" />
          <ellipse className="traco" cx="60" cy="43" rx="15" ry="8" />
          <circle className="preenche" cx="60" cy="22" r="5" fill="var(--color-sol)" />
        </>
      );
    case "balao":
      return (
        <>
          <path
            className="traco"
            d="M20 28 h80 a8 8 0 0 1 8 8 v40 a8 8 0 0 1 -8 8 H54 l-20 18 v-18 h-14 a8 8 0 0 1 -8 -8 V36 a8 8 0 0 1 8 -8 z"
          />
          <circle className="preenche" cx="42" cy="56" r="4.5" fill="var(--color-sol)" />
          <circle className="traco" cx="62" cy="56" r="4.5" />
          <circle className="traco" cx="82" cy="56" r="4.5" />
        </>
      );
    case "calendario":
      return (
        <>
          <rect className="traco" x="18" y="24" width="84" height="78" rx="10" />
          <path className="traco" d="M18 48 H102 M40 14 V34 M80 14 V34" />
          <circle className="traco" cx="40" cy="66" r="3.5" />
          <circle className="traco" cx="60" cy="66" r="3.5" />
          <circle className="traco" cx="80" cy="66" r="3.5" />
          <circle className="traco" cx="40" cy="84" r="3.5" />
          <circle className="preenche" cx="60" cy="84" r="6" fill="var(--color-sol)" />
        </>
      );
    case "xicara":
      return (
        <>
          <path className="traco" d="M24 56 h62 v20 a24 24 0 0 1 -24 24 h-14 a24 24 0 0 1 -24 -24 z" />
          <path className="traco" d="M86 62 h6 a10 10 0 0 1 0 20 h-8" />
          <path className="traco" d="M44 44 q-7 -9 0 -18" />
          <path className="traco" d="M62 44 q-7 -9 0 -18" />
          <circle className="preenche" cx="80" cy="24" r="5" fill="var(--color-sol)" />
        </>
      );
    case "escada":
      return (
        <>
          <path className="traco" d="M14 102 h24 v-22 h24 v-22 h24 v-22 h20" />
          <path className="traco" d="M14 102 H106" />
          <circle className="preenche" cx="100" cy="20" r="7" fill="var(--color-sol)" />
        </>
      );
    case "espiral":
      return (
        <>
          <path
            className="traco"
            d="M60 60 c5 -5 12 0 9 7 c-5 10 -20 5 -19 -9 c3 -18 31 -18 33 3 c3 24 -35 29 -43 3 c-7 -29 25 -44 49 -27"
          />
          <circle className="preenche" cx="100" cy="30" r="6" fill="var(--color-sol)" />
        </>
      );
    case "coracao":
      return (
        <>
          <path className="traco" d="M60 100 C20 72 12 46 28 32 C42 20 56 28 60 40 C64 28 78 20 92 32 C108 46 100 72 60 100 Z" />
          <circle className="preenche" cx="84" cy="48" r="5" fill="var(--color-sol)" />
        </>
      );
  }
}

export function Desenho({
  nome,
  className = "",
  desenhar = false,
}: {
  nome: DesenhoNome;
  className?: string;
  desenhar?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      aria-hidden="true"
      focusable="false"
      {...(desenhar ? { "data-desenho": "" } : {})}
    >
      <Conteudo nome={nome} />
    </svg>
  );
}
