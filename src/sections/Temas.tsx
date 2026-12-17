import { useRef } from "react";
import { Link } from "react-router";
import { outrosTemas, temas } from "../data/clinic";
import { Desenho } from "../components/art/Desenho";
import { IconeSeta } from "../components/Icones";
import { gsap, TELA_GRANDE, comMovimento, useGSAP } from "../motion/gsap";
import { useRevelar } from "../motion/useRevelar";

// No computador, a seção fica presa e os cartões correm de lado enquanto se rola.
// No celular é um carrossel de deslizar com o dedo.
export function Temas() {
  const ref = useRef<HTMLElement>(null);
  useRevelar(ref);

  useGSAP(
    () => {
      if (!comMovimento() || !ref.current) return;
      const raiz = ref.current;
      const mm = gsap.matchMedia();
      mm.add(TELA_GRANDE, () => {
        const trilho = raiz.querySelector<HTMLElement>(".temas-trilho");
        const fila = raiz.querySelector<HTMLElement>(".temas-fila");
        const barra = raiz.querySelector<HTMLElement>(".temas-barra");
        if (!trilho || !fila) return;
        gsap.killTweensOf(Array.from(fila.children));
        gsap.set(Array.from(fila.children), { opacity: 1, y: 0 });
        trilho.style.overflowX = "hidden";
        trilho.style.scrollSnapType = "none";
        const distancia = () => Math.max(0, fila.scrollWidth - trilho.clientWidth);
        const tween = gsap.to(fila, {
          x: () => -distancia(),
          ease: "none",
          scrollTrigger: {
            trigger: raiz,
            start: "top top",
            end: () => `+=${distancia() + window.innerHeight * 0.4}`,
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (s) => barra && gsap.set(barra, { scaleX: s.progress }),
          },
        });
        return () => {
          tween.kill();
          trilho.style.overflowX = "";
          trilho.style.scrollSnapType = "";
          gsap.set(fila, { clearProps: "transform" });
        };
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="temas" className="fit-section secao overflow-hidden bg-creme">
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p data-reveal className="chapeu">
              Com o que posso ajudar
            </p>
            <h2 data-titulo className="titulo mt-5">
              Temas que <em>acolho</em>
            </h2>
          </div>
          <p data-reveal className="max-w-sm text-[15px] text-suave">
            Cada pessoa chega de um jeito. Escolha um tema para saber mais, ou apenas converse comigo.
          </p>
        </div>
      </div>

      <div className="temas-trilho rolar-x mt-10 pb-4 pl-[max(20px,calc((100vw-82rem)/2+clamp(20px,4.5vw,56px)))]">
        <div className="temas-fila flex w-max gap-5 pr-[clamp(20px,4.5vw,56px)]">
          {temas.map((t) => (
            <Link
              key={t.slug}
              to={`/temas/${t.slug}`}
              className="cartao group flex w-[min(21rem,78vw)] flex-none snap-start flex-col p-7 transition-[translate,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_26px_44px_-30px_rgba(29,61,72,0.55)]"
            >
              <Desenho nome={t.desenho} className="h-[clamp(4.5rem,11svh,6.5rem)] w-[clamp(4.5rem,11svh,6.5rem)] text-mar" />
              <h3 className="mt-5 text-[1.55rem]">{t.nome}</h3>
              <p className="mt-2 flex-1 text-[15px] text-suave">{t.chamada}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-[14px] font-semibold text-petroleo transition-[gap] group-hover:gap-4">
                Saber mais <IconeSeta />
              </span>
            </Link>
          ))}
          {temas
            .filter((t) => t.destaque)
            .map((t) => (
              <Link
                key={`d-${t.slug}`}
                to={`/temas/${t.slug}`}
                className="group flex w-[min(21rem,78vw)] flex-none snap-start flex-col rounded-3xl border border-ambar/40 bg-papel p-7 transition-[translate] duration-500 hover:-translate-y-1.5"
              >
                <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-ambar">{t.destaque!.chapeu}</p>
                <h3 className="mt-5 text-[1.55rem]">{t.destaque!.titulo}</h3>
                <p className="mt-2 flex-1 text-[15px] text-suave">Metodologia que busca a origem emocional dos sintomas.</p>
                <span className="mt-6 inline-flex items-center gap-2 text-[14px] font-semibold text-petroleo transition-[gap] group-hover:gap-4">
                  Saber mais <IconeSeta />
                </span>
              </Link>
            ))}
          <div className="flex w-[min(21rem,78vw)] flex-none snap-start flex-col justify-center rounded-3xl bg-petroleo p-7 text-creme">
            <p className="font-serif text-[1.45rem] leading-tight">Também acolho</p>
            <ul className="mt-4 space-y-1.5 text-[15px] text-creme/85">
              {outrosTemas.map((o) => (
                <li key={o} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 flex-none rounded-full bg-sol" />
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="container-site mt-6 hidden lg:block">
        <div className="h-px w-full bg-linha">
          <div className="temas-barra h-px origin-left scale-x-0 bg-ambar" />
        </div>
      </div>
    </section>
  );
}
