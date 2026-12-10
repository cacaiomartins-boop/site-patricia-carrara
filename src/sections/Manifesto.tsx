import { useRef } from "react";
import { manifesto } from "../data/clinic";
import { Desenho } from "../components/art/Desenho";
import { comMovimento, gsap, useGSAP } from "../motion/gsap";

// Frase grande que vai "acendendo" palavra por palavra enquanto se rola.
export function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const palavras = manifesto.split(" ");

  useGSAP(
    () => {
      if (!comMovimento() || !ref.current) return;
      gsap.to(ref.current.querySelectorAll(".palavra"), {
        opacity: 1,
        stagger: 0.12,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top 68%", end: "bottom 62%", scrub: 0.6 },
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} data-fundo="escuro" className="tom-escuro grao relative overflow-hidden bg-noite py-[clamp(88px,16svh,180px)]">
      <Desenho nome="sol" className="gira absolute -right-16 top-8 h-56 w-56 text-mel/20 sm:h-80 sm:w-80" />
      <div className="container-site relative">
        <p className="chapeu">No fundo, uma convicção</p>
        <p className="mt-8 max-w-[56rem] font-serif text-[clamp(1.9rem,min(4.2vw,7svh),3.6rem)] leading-[1.18] text-creme">
          {palavras.map((p, i) => (
            <span key={i} className="palavra">
              {p}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
