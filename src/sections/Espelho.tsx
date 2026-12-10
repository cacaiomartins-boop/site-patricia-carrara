import { useRef } from "react";
import { espelho } from "../data/clinic";
import { Constelacao } from "../components/art/Constelacao";
import { gsap, TELA_GRANDE, comMovimento, useGSAP } from "../motion/gsap";
import { useRevelar } from "../motion/useRevelar";

// "Talvez você se reconheça": no computador a seção fica presa e cada frase acende uma estrela.
export function Espelho() {
  const ref = useRef<HTMLElement>(null);
  useRevelar(ref);

  useGSAP(
    () => {
      if (!comMovimento() || !ref.current) return;
      const raiz = ref.current;
      const mm = gsap.matchMedia();
      mm.add(TELA_GRANDE, () => {
        const frases = gsap.utils.toArray<HTMLElement>(".esp-frase", raiz);
        const estrelas = gsap.utils.toArray<SVGElement>(".estrela", raiz);
        const fios = gsap.utils.toArray<SVGElement>(".fio", raiz);
        if (frases.length < 2) return;

        gsap.killTweensOf(frases); // a pilha das frases é comandada pela linha do tempo abaixo
        gsap.set(frases, { opacity: 0, y: 28 });
        gsap.set(frases[0], { opacity: 1, y: 0 });
        gsap.set(estrelas, { opacity: 0.22, scale: 0.7 });
        gsap.set(estrelas[0], { opacity: 1, scale: 1 });
        gsap.set(fios, { drawSVG: 0 });
        gsap.set(raiz.querySelector(".esp-nota"), { opacity: 0 });

        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: { trigger: raiz, start: "top top", end: "+=190%", pin: true, scrub: 0.6, anticipatePin: 1 },
        });
        for (let i = 1; i < frases.length; i++) {
          tl.to(frases[i - 1], { opacity: 0, y: -28, duration: 0.45 })
            .to(fios[i - 1], { drawSVG: "100%", duration: 0.7 }, "<")
            .to(estrelas[i], { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(2)" }, "<0.3")
            .fromTo(frases[i], { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 0.55 }, "<0.1")
            .to({}, { duration: 0.55 });
        }
        tl.to(raiz.querySelector(".esp-nota"), { opacity: 1, duration: 0.5 }, ">-0.1");
        return () => {
          gsap.set(frases, { opacity: 1, y: 0 });
          gsap.set(estrelas, { opacity: 1, scale: 1 });
          gsap.set(fios, { drawSVG: "100%" });
          gsap.set(raiz.querySelector(".esp-nota"), { opacity: 1 });
        };
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="espelho" className="fit-section secao bg-bruma/55">
      <div className="container-site grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div>
          <p data-reveal className="chapeu">
            {espelho.chapeu}
          </p>
          <h2 data-titulo className="titulo mt-5">
            {espelho.titulo[0]}
            <em>{espelho.titulo[1]}</em>
          </h2>
          <div className="pilha mt-8" aria-live="off">
            {espelho.frases.map((f, i) => (
              <p
                key={f}
                data-reveal
                className="esp-frase mb-4 font-serif text-[clamp(1.35rem,min(2.5vw,4.2svh),2.15rem)] leading-[1.25] text-petroleo lg:mb-0"
              >
                <span className="mr-2 text-[0.6em] font-sans font-semibold tracking-[0.2em] text-ambar">0{i + 1}</span>
                {f}
              </p>
            ))}
          </div>
          <p className="esp-nota mt-8 max-w-md text-[14px] text-suave">{espelho.nota}</p>
        </div>

        <div className="relative">
          <Constelacao className="mx-auto w-full max-w-[34rem] text-petroleo" />
          <p className="mt-2 text-center text-[13px] italic text-suave">{espelho.legenda}</p>
        </div>
      </div>
    </section>
  );
}
