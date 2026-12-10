import { useRef } from "react";
import { abordagem } from "../data/clinic";
import { Desenho } from "../components/art/Desenho";
import { Ancora } from "../components/Ancora";
import { IconeSeta } from "../components/Icones";
import { useRevelar } from "../motion/useRevelar";

export function Abordagem() {
  const ref = useRef<HTMLElement>(null);
  useRevelar(ref);

  return (
    <section ref={ref} id="abordagem" className="secao bg-papel">
      <div className="container-site">
        <p data-reveal className="chapeu">
          {abordagem.chapeu}
        </p>
        <h2 data-titulo className="titulo mt-5 max-w-3xl">
          {abordagem.titulo[0]}
          <em>{abordagem.titulo[1]}</em>
        </h2>
        <p data-reveal className="mt-5 max-w-2xl text-[1.05rem] text-tinta/85 lg:mt-[clamp(0.75rem,2svh,1.25rem)]">
          {abordagem.texto}
        </p>

        <div data-grupo className="mt-12 grid gap-6 md:grid-cols-3 lg:mt-[clamp(1.25rem,4svh,3rem)]">
          {abordagem.cartoes.map((c) => (
            <article key={c.nome} className="cartao p-8 lg:p-[clamp(1.25rem,3.2svh,2rem)]">
              <Desenho nome={c.desenho} desenhar className="h-20 w-20 text-mar lg:h-[clamp(3rem,8svh,5rem)] lg:w-[clamp(3rem,8svh,5rem)]" />
              <h3 className="mt-5 text-[1.7rem] lg:mt-[clamp(0.6rem,2svh,1.25rem)]">{c.nome}</h3>
              <p className="mt-3 text-[15.5px] text-suave">{c.frase}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 grid items-center gap-6 rounded-3xl bg-bruma p-7 sm:p-9 lg:mt-[clamp(1rem,3svh,2.5rem)] lg:grid-cols-[1.4fr_auto] lg:p-[clamp(1.25rem,3svh,2.25rem)]">
          <p data-reveal className="max-w-2xl text-[15.5px] text-tinta/85">
            {abordagem.nota}
          </p>
          <Ancora para="/abordagem" className="link-fio justify-self-start lg:justify-self-end">
            {abordagem.link} <IconeSeta />
          </Ancora>
        </div>
      </div>
    </section>
  );
}
