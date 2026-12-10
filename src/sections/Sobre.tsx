import { useRef } from "react";
import { clinic, sobre } from "../data/clinic";
import { Desenho } from "../components/art/Desenho";
import { Trilha } from "../components/art/Marca";
import { useRevelar } from "../motion/useRevelar";

export function Sobre() {
  const ref = useRef<HTMLElement>(null);
  useRevelar(ref);

  return (
    <section ref={ref} id="sobre" className="secao bg-creme">
      <div className="container-site grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div data-reveal className="relative mx-auto w-full max-w-[22rem] lg:max-w-none">
          <div className="arco relative mx-auto aspect-[3/4] w-full max-w-[24rem] overflow-hidden bg-bruma">
            <img
              src={clinic.fotoSobre}
              width={640}
              height={640}
              alt={`${clinic.nome}, psicóloga`}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          </div>
          <Desenho nome="lua" className="flutua absolute -left-2 -top-8 h-20 w-20 text-mar sm:-left-10 sm:h-24 sm:w-24" />
          <Trilha className="absolute -bottom-8 left-1/2 w-60 -translate-x-1/2 text-maresia" />
        </div>

        <div>
          <p data-reveal className="chapeu">
            {sobre.chapeu}
          </p>
          <h2 data-titulo className="titulo mt-5">
            {sobre.titulo[0]}
            <em>{sobre.titulo[1]}</em>
          </h2>
          <div className="mt-6 space-y-4 text-[1.04rem] text-tinta/85 lg:mt-[clamp(1rem,3svh,1.5rem)] lg:space-y-[clamp(0.6rem,1.8svh,1rem)]">
            {sobre.paragrafos.map((p) => (
              <p key={p} data-reveal>
                {p}
              </p>
            ))}
          </div>
          <dl data-grupo className="mt-9 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:mt-[clamp(1.25rem,3.5svh,2.25rem)] lg:gap-y-[clamp(0.6rem,2svh,1.25rem)]">
            {sobre.dados.map((d) => (
              <div key={d.rotulo} className="border-t border-linha pt-3">
                <dt className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-ambar">{d.rotulo}</dt>
                <dd className="mt-1 font-serif text-[1.15rem] leading-snug text-petroleo">{d.valor}</dd>
              </div>
            ))}
          </dl>
          <a
            data-reveal
            href={clinic.doctoralia}
            target="_blank"
            rel="noopener noreferrer"
            className="link-fio mt-8 lg:mt-[clamp(1rem,3svh,2rem)]"
          >
            {sobre.linkDoctoralia}
          </a>
        </div>
      </div>
    </section>
  );
}

// Faixa de frases que corre devagar entre as seções.
export function Faixa() {
  const itens = [...sobre.frases, ...sobre.frases, ...sobre.frases, ...sobre.frases];
  return (
    <div className="overflow-hidden border-y border-linha bg-bruma py-5" aria-hidden="true">
      <div className="faixa flex w-max items-center gap-10">
        {itens.map((f, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap font-serif text-[1.35rem] italic text-petroleo">
            {f}
            <span className="h-2.5 w-2.5 rounded-full bg-sol" />
          </span>
        ))}
      </div>
    </div>
  );
}
