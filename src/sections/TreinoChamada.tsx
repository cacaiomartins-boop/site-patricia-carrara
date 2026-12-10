import { useRef } from "react";
import { treinoChamada } from "../data/clinic";
import { Ancora } from "../components/Ancora";
import { IconeSeta } from "../components/Icones";
import { Desenho } from "../components/art/Desenho";
import { useRevelar } from "../motion/useRevelar";

export function TreinoChamada() {
  const ref = useRef<HTMLElement>(null);
  useRevelar(ref);

  return (
    <section ref={ref} id="treino" className="secao overflow-hidden bg-papel">
      <div className="container-site grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div>
          <p data-reveal className="chapeu">
            {treinoChamada.chapeu}
          </p>
          <h2 data-titulo className="titulo mt-5">
            {treinoChamada.titulo[0]}
            <em>{treinoChamada.titulo[1]}</em>
          </h2>
          <p data-reveal className="mt-6 max-w-lg text-[1.04rem] text-tinta/85">
            {treinoChamada.texto}
          </p>
          <Ancora para="/treino-cognitivo" className="link-fio mt-8">
            {treinoChamada.botao} <IconeSeta />
          </Ancora>
        </div>
        <div data-reveal className="flex justify-center">
          <Desenho nome="constelacao" desenhar className="h-56 w-56 text-mar sm:h-72 sm:w-72" />
        </div>
      </div>
    </section>
  );
}
