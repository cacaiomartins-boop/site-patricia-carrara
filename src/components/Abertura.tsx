import { useRef } from "react";
import { clinic } from "../data/clinic";
import { Constelacao } from "./art/Constelacao";
import { gsap, useGSAP } from "../motion/gsap";

// Cortina de abertura (só na primeira visita à página inicial, nesta aba).
export function Abertura() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      const html = document.documentElement;
      if (!html.classList.contains("intro") || !ref.current || !contextSafe) return;
      const raiz = ref.current;
      let acabou = false;

      const fim = contextSafe(() => {
        if (acabou) return;
        acabou = true;
        try {
          sessionStorage.setItem("pc_intro", "1");
        } catch {
          /* sem sessionStorage: a abertura só volta a aparecer ao recarregar */
        }
        html.classList.remove("intro");
        window.dispatchEvent(new Event("abertura:fim"));
      });

      const sair = contextSafe(() => {
        gsap.to(raiz, { yPercent: -100, duration: 0.95, ease: "power4.inOut", onComplete: fim });
      });

      const estrelas = raiz.querySelectorAll(".estrela");
      const fios = raiz.querySelectorAll(".fio");
      gsap.set(estrelas, { opacity: 0, scale: 0.2 });
      gsap.set(fios, { drawSVG: 0 });
      gsap.set(raiz.querySelectorAll("[data-abre]"), { opacity: 0, y: 18 });

      const tl = gsap.timeline({ onComplete: sair });
      tl.to(estrelas, { opacity: 1, scale: 1, duration: 0.7, stagger: 0.14, ease: "back.out(2.4)" })
        .to(fios, { drawSVG: "100%", duration: 0.7, stagger: 0.14, ease: "power2.inOut" }, 0.35)
        .to(raiz.querySelectorAll("[data-abre]"), { opacity: 1, y: 0, duration: 0.9, stagger: 0.18, ease: "power3.out" }, 0.9)
        .to({}, { duration: 0.6 });

      const pular = raiz.querySelector("button");
      const aoPular = contextSafe(() => {
        tl.kill();
        sair();
      });
      pular?.addEventListener("click", aoPular);
      return () => pular?.removeEventListener("click", aoPular);
    },
    { scope: ref }
  );

  return (
    <div
      ref={ref}
      className="abertura fixed inset-0 z-[100] flex-col items-center justify-center bg-noite px-6 text-center text-creme"
      aria-hidden="true"
    >
      <Constelacao className="w-[min(78vw,26rem)] text-mel" />
      <p data-abre className="mt-8 font-serif text-[clamp(2rem,6vw,3.2rem)] leading-none text-creme">
        {clinic.nome}
      </p>
      <p data-abre className="mt-4 text-[12px] font-semibold uppercase tracking-[0.24em] text-mel">
        Psicóloga · Terapia online
      </p>
      <button
        type="button"
        tabIndex={-1}
        className="absolute bottom-8 rounded-full border border-creme/30 px-5 py-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-creme/80 transition-colors hover:bg-creme/10"
      >
        Pular
      </button>
    </div>
  );
}
