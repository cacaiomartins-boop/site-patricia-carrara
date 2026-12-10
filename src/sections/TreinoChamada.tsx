import { useRef } from "react";
import { treinoChamada } from "../data/clinic";
import { Ancora } from "../components/Ancora";
import { IconeSeta } from "../components/Icones";
import { LigueOsPontos } from "../components/LigueOsPontos";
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
        <div data-reveal className="cartao p-5 shadow-[0_30px_60px_-44px_rgba(29,61,72,0.55)] sm:p-8">
          <LigueOsPontos />
        </div>
      </div>
    </section>
  );
}
