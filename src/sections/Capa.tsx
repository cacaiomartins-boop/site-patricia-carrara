import { useRef } from "react";
import { capa, clinic, mensagens } from "../data/clinic";
import { Selo } from "../components/art/Marca";
import { Desenho } from "../components/art/Desenho";
import { BotaoWhats, Magnetico } from "../components/Botoes";
import { Ancora } from "../components/Ancora";
import { IconeSeta } from "../components/Icones";
import { comMovimento, depoisDaAbertura, gsap, ScrollTrigger, SplitText, useGSAP } from "../motion/gsap";

export function Capa() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!comMovimento() || !ref.current) return;
      const raiz = ref.current;
      const h1 = raiz.querySelector<HTMLElement>("h1");
      const resto = raiz.querySelectorAll<HTMLElement>("[data-hero]:not(h1):not([data-foto])");
      const foto = raiz.querySelector<HTMLElement>("[data-foto]");

      const entrar = () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        if (h1) {
          const dividido = SplitText.create(h1, { type: "lines" });
          gsap.set(h1, { opacity: 1 });
          tl.from(dividido.lines, { yPercent: 60, opacity: 0, duration: 1.2, stagger: 0.14 }, 0);
        }
        tl.to(resto, { opacity: 1, y: 0, duration: 1, stagger: 0.1 }, 0.35);
        if (foto) {
          tl.fromTo(
            foto,
            { opacity: 0, clipPath: "inset(14% 6% 0% 6% round 999px 999px 24px 24px)", scale: 1.04 },
            { opacity: 1, clipPath: "inset(0% 0% 0% 0% round 999px 999px 24px 24px)", scale: 1, duration: 1.6, ease: "power4.out" },
            0.1
          );
        }
      };
      gsap.set(resto, { y: 26 });
      const parar = depoisDaAbertura(entrar);

      // a foto desce um pouco mais devagar que a página
      const img = raiz.querySelector(".foto-img");
      if (img) {
        gsap.to(img, {
          yPercent: 7,
          ease: "none",
          scrollTrigger: { trigger: raiz, start: "top top", end: "bottom top", scrub: true },
        });
      }
      return () => {
        parar();
        ScrollTrigger.getAll().forEach((s) => s.trigger === raiz && s.kill());
      };
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="inicio" className="fit-section grao overflow-hidden pb-14 pt-28 lg:pb-10">
      <div className="container-site grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14">
        <div className="relative z-10">
          <p data-hero className="chapeu">
            {capa.chapeu}
          </p>
          <h1
            data-hero
            className="mt-5 text-[clamp(2.7rem,min(6vw,10.5svh),5.1rem)]"
          >
            {capa.titulo[0]}{" "}
            <br />
            <em className="text-ambar">{capa.titulo[1]}</em>
          </h1>
          <p data-hero className="mt-6 max-w-[34rem] text-[clamp(1rem,min(1.5vw,2.6svh),1.18rem)] text-tinta/85">
            {capa.texto}
          </p>
          <div data-hero className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Magnetico>
              <BotaoWhats mensagem={mensagens.geral} origem="capa" />
            </Magnetico>
            <Ancora para="/#abordagem" className="link-fio">
              Como eu trabalho <IconeSeta />
            </Ancora>
          </div>
          <ul data-hero className="mt-9 grid max-w-[36rem] grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-3 sm:gap-5">
            {capa.cartoes.map((c) => (
              <li key={c.palavra} className="border-t border-linha pt-3">
                <p className="font-serif text-[clamp(1rem,1.5vw,1.25rem)] leading-tight text-petroleo">{c.palavra}</p>
                <p className="mt-1 text-[13px] leading-snug text-suave">{c.linha}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[min(25rem,46svh,100%)] lg:max-w-[min(26rem,52svh)]">
          <div data-hero data-foto className="arco relative aspect-[4/5] overflow-hidden bg-bruma">
            <img
              src={clinic.foto}
              srcSet={`${clinic.fotoPequena} 560w, ${clinic.foto} 760w`}
              sizes="(min-width: 1024px) 26rem, 80vw"
              width={760}
              height={1013}
              alt={`${clinic.titulo} ${clinic.nome}`}
              fetchPriority="high"
              className="foto-img absolute inset-0 h-[112%] w-full object-cover object-top"
            />
          </div>
          <Desenho nome="constelacao" className="flutua absolute -right-5 -top-6 h-24 w-24 text-mar sm:-right-9 sm:h-28 sm:w-28" />
          <Selo texto={capa.selo} className="absolute -bottom-9 -left-5 h-28 w-28 text-petroleo sm:-left-12 sm:h-32 sm:w-32" />
        </div>
      </div>
    </section>
  );
}
