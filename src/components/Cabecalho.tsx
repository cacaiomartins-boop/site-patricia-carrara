import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { clinic, menu, mensagens } from "../data/clinic";
import { Marca } from "./art/Marca";
import { Ancora } from "./Ancora";
import { BotaoWhats } from "./Botoes";
import { IconeFechar, IconeMenu } from "./Icones";

export function Cabecalho() {
  const [escondido, setEscondido] = useState(false);
  const [noTopo, setNoTopo] = useState(true);
  const [escuro, setEscuro] = useState(false);
  const [aberto, setAberto] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setAberto(false), [pathname]);

  useEffect(() => {
    let ultimo = window.scrollY;
    const aoRolar = () => {
      const y = window.scrollY;
      setEscondido(y > ultimo + 2 && y > 160);
      if (y < ultimo - 2) setEscondido(false);
      ultimo = y;
      setNoTopo(y < 24);
      let sobreEscuro = false;
      document.querySelectorAll<HTMLElement>('[data-fundo="escuro"]').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= 40 && r.bottom > 40) sobreEscuro = true;
      });
      setEscuro(sobreEscuro);
    };
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    window.addEventListener("resize", aoRolar);
    return () => {
      window.removeEventListener("scroll", aoRolar);
      window.removeEventListener("resize", aoRolar);
    };
  }, [pathname]);

  useEffect(() => {
    if (!aberto) return;
    document.body.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    window.addEventListener("keydown", esc);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", esc);
    };
  }, [aberto]);

  const sobreEscuro = escuro && !aberto;
  const fundo = noTopo
    ? "bg-transparent"
    : sobreEscuro
      ? "bg-noite/85 backdrop-blur-md"
      : "bg-papel/88 backdrop-blur-md shadow-[0_1px_0_0_var(--color-linha)]";
  const texto = sobreEscuro ? "text-creme" : "text-petroleo";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow] duration-500 ${fundo} ${texto} ${
          escondido && !aberto ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <div className="container-site flex h-[68px] items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-3" aria-label={`${clinic.nome}, página inicial`}>
            <Marca className="h-9 w-9 flex-none" />
            <span className="leading-tight">
              <span className="block font-serif text-[1.3rem] leading-none">{clinic.nome}</span>
              <span className="mt-1 hidden text-[10.5px] font-semibold uppercase tracking-[0.2em] opacity-70 sm:block">
                {clinic.titulo} · {clinic.crp}
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 min-[1100px]:flex" aria-label="Principal">
            {menu.map((m) => (
              <Ancora
                key={m.rotulo}
                para={m.para}
                className="text-[14px] font-semibold opacity-80 transition-opacity hover:opacity-100"
              >
                {m.rotulo}
              </Ancora>
            ))}
            <BotaoWhats
              mensagem={mensagens.geral}
              origem="cabecalho"
              variante={sobreEscuro ? "sol" : "cheio"}
              className="!min-h-[42px] !px-5 !py-2 !text-[14px]"
            >
              Conversar
            </BotaoWhats>
          </nav>

          <button
            type="button"
            className="-mr-2 rounded-full p-2 min-[1100px]:hidden"
            aria-label="Abrir menu"
            aria-expanded={aberto}
            onClick={() => setAberto(true)}
          >
            <IconeMenu />
          </button>
        </div>
      </header>

      {aberto && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-noite px-6 pb-8 pt-4 text-creme" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="flex h-[52px] items-center justify-between">
            <span className="flex items-center gap-3">
              <Marca className="h-9 w-9 text-creme" />
              <span className="font-serif text-[1.3rem]">{clinic.nome}</span>
            </span>
            <button type="button" className="-mr-2 rounded-full p-2" aria-label="Fechar menu" onClick={() => setAberto(false)}>
              <IconeFechar />
            </button>
          </div>
          <nav className="mt-8 flex flex-1 flex-col gap-1 overflow-y-auto" aria-label="Menu">
            {menu.map((m) => (
              <Ancora
                key={m.rotulo}
                para={m.para}
                aoClicar={() => setAberto(false)}
                className="border-b border-creme/10 py-4 font-serif text-[1.9rem] leading-none text-creme transition-colors hover:text-mel"
              >
                {m.rotulo}
              </Ancora>
            ))}
          </nav>
          <BotaoWhats mensagem={mensagens.geral} origem="menu" variante="sol" className="mt-6 w-full">
            Conversar no WhatsApp
          </BotaoWhats>
        </div>
      )}
    </>
  );
}
