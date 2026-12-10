import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router";
import { Abertura } from "./components/Abertura";
import { Cabecalho } from "./components/Cabecalho";
import { Flutuante } from "./components/Flutuante";
import { Rodape } from "./components/Rodape";
import { metaDe } from "./lib/seo";
import { Rolagem, RolagemSuave } from "./motion/RolagemSuave";
import Home from "./pages/Home";
import { NaoEncontrada, PaginaAbordagem, PaginaPrivacidade, PaginaTema, PaginaTreino } from "./pages/Internas";

// Troca título e descrição quando a pessoa navega sem recarregar a página.
function Seo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const m = metaDe(pathname);
    document.title = m.titulo;
    document.querySelector('meta[name="description"]')?.setAttribute("content", m.descricao);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <a
        href="#conteudo"
        className="fixed left-4 top-3 z-[120] -translate-y-24 rounded-full bg-petroleo px-5 py-2 text-[14px] font-semibold text-creme focus:translate-y-0"
      >
        Pular para o conteúdo
      </a>
      <RolagemSuave />
      <Rolagem />
      <Seo />
      <Abertura />
      <Cabecalho />
      <main id="conteudo">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/abordagem" element={<PaginaAbordagem />} />
          <Route path="/treino-cognitivo" element={<PaginaTreino />} />
          <Route path="/temas/:slug" element={<PaginaTema />} />
          <Route path="/privacidade" element={<PaginaPrivacidade />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>
      <Rodape />
      <Flutuante />
    </>
  );
}
