import { useRef } from "react";
import { etapas, online } from "../data/clinic";
import { Desenho } from "../components/art/Desenho";
import { useRevelar } from "../motion/useRevelar";

export function ComoFunciona() {
  const ref = useRef<HTMLElement>(null);
  useRevelar(ref);

  return (
    <section ref={ref} id="como-funciona" className="secao bg-creme">
      <div className="container-site">
        <p data-reveal className="chapeu">
          {etapas.chapeu}
        </p>
        <h2 data-titulo className="titulo mt-5 max-w-3xl lg:max-w-none">
          {etapas.titulo[0]}
          <em>{etapas.titulo[1]}</em>
        </h2>

        <ol data-grupo className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-[clamp(1.25rem,4svh,3rem)] lg:grid-cols-4">
          {etapas.passos.map((p, i) => (
            <li key={p.nome} className="relative border-t border-linha pt-6 lg:pt-[clamp(0.9rem,2.5svh,1.5rem)]">
              <span className="absolute -top-[5px] left-0 h-2.5 w-2.5 rounded-full bg-sol" />
              <Desenho nome={p.desenho} desenhar className="h-16 w-16 text-mar lg:h-[clamp(2.5rem,6.5svh,4rem)] lg:w-[clamp(2.5rem,6.5svh,4rem)]" />
              <p className="mt-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-ambar">Passo {i + 1}</p>
              <h3 className="mt-1 text-[1.4rem]">{p.nome}</h3>
              <p className="mt-2 text-[15px] text-suave">{p.texto}</p>
            </li>
          ))}
        </ol>

        <div className="mt-20 rounded-[2rem] bg-bruma px-7 py-10 sm:px-12 sm:py-12 lg:mt-[clamp(1.5rem,5svh,4rem)] lg:py-[clamp(1.5rem,4.5svh,3rem)]">
          <p data-reveal className="chapeu">
            {online.chapeu}
          </p>
          <h2 data-titulo className="titulo mt-4 max-w-2xl">
            {online.titulo[0]}
            <em>{online.titulo[1]}</em>
          </h2>
          <div data-grupo className="mt-8 grid gap-6 md:grid-cols-3 lg:mt-[clamp(1rem,3svh,2rem)]">
            {online.itens.map((o) => (
              <div key={o.nome} className="border-t border-petroleo/20 pt-4">
                <h3 className="text-[1.25rem]">{o.nome}</h3>
                <p className="mt-2 text-[15px] text-tinta/80">{o.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
