import { useRef, type ReactNode } from "react";
import { Link, useParams } from "react-router";
import {
  abordagemPagina,
  aviso,
  clinic,
  mensagens,
  temas,
  treino,
  type DesenhoNome,
} from "../data/clinic";
import { Desenho } from "../components/art/Desenho";
import { Trilha } from "../components/art/Marca";
import { BotaoWhats } from "../components/Botoes";
import { IconeSeta } from "../components/Icones";
import { useRevelar } from "../motion/useRevelar";

function Cabeca({
  chapeu,
  children,
  intro,
  desenho,
}: {
  chapeu: string;
  children: ReactNode;
  intro: string;
  desenho: DesenhoNome;
}) {
  return (
    <header className="grao relative overflow-hidden bg-bruma/60 pb-16 pt-32 sm:pt-40">
      <div className="container-site grid items-center gap-8 lg:grid-cols-[1.4fr_0.6fr]">
        <div>
          <p data-reveal className="chapeu">
            {chapeu}
          </p>
          <h1 data-titulo className="mt-5 max-w-3xl text-[clamp(2.4rem,5.2vw,4.4rem)]">
            {children}
          </h1>
          <p data-reveal className="mt-6 max-w-2xl text-[1.1rem] text-tinta/85">
            {intro}
          </p>
        </div>
        <Desenho nome={desenho} desenhar className="flutua mx-auto hidden h-56 w-56 text-mar lg:block" />
      </div>
    </header>
  );
}

function ChamadaFinal({ mensagem, origem, titulo }: { mensagem: string; origem: string; titulo: string }) {
  return (
    <section className="secao bg-petroleo text-center text-creme" data-fundo="escuro" data-esconde-whats>
      <div className="container-site flex flex-col items-center">
        <h2 data-titulo className="max-w-2xl text-[clamp(1.9rem,4vw,3rem)] !text-creme">
          {titulo}
        </h2>
        <p data-reveal className="mt-4 max-w-lg text-creme/80">
          Sem pressão e sem compromisso. A primeira conversa serve para a gente se conhecer.
        </p>
        <div data-reveal className="mt-8">
          <BotaoWhats mensagem={mensagem} origem={origem} variante="sol" />
        </div>
      </div>
    </section>
  );
}

export function PaginaTema() {
  const { slug } = useParams();
  const tema = temas.find((t) => t.slug === slug);
  const ref = useRef<HTMLDivElement>(null);
  useRevelar(ref);
  if (!tema) return <NaoEncontrada />;
  const outros = temas.filter((t) => t.slug !== tema.slug);

  return (
    <div ref={ref}>
      <Cabeca chapeu="Tema" intro={tema.intro} desenho={tema.desenho}>
        {tema.nome}
      </Cabeca>
      {tema.destaque && (
        <section className="bg-petroleo py-12 text-creme">
          <div className="container-site max-w-3xl">
            <p data-reveal className="text-[12px] font-semibold uppercase tracking-[0.2em] text-sol">
              {tema.destaque.chapeu}
            </p>
            <h2 data-titulo className="mt-3 font-serif text-[clamp(1.9rem,4vw,2.6rem)] leading-tight !text-creme">
              {tema.destaque.titulo}
            </h2>
            <p data-reveal className="mt-4 text-[1.05rem] leading-relaxed text-creme/90">
              {tema.destaque.texto}
            </p>
          </div>
        </section>
      )}
      <section className="secao bg-creme">
        <div className="container-site grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 data-titulo className="titulo">
              Sinais que <em>podem aparecer</em>
            </h2>
            <ul data-grupo className="mt-8 space-y-4">
              {tema.sinais.map((s) => (
                <li key={s} className="flex gap-3 border-t border-linha pt-4 text-[1.02rem] text-tinta/90">
                  <span className="mt-2.5 h-2 w-2 flex-none rounded-full bg-sol" />
                  {s}
                </li>
              ))}
            </ul>
            <p data-reveal className="mt-6 text-[14px] text-suave">
              Reconhecer-se aqui não é diagnóstico: é um ponto de partida para conversar.
            </p>
          </div>
          <div>
            <h2 data-titulo className="titulo">
              Como a terapia <em>ajuda</em>
            </h2>
            <div className="prosa mt-8">
              {tema.comoAjuda.map((p) => (
                <p key={p} data-reveal>
                  {p}
                </p>
              ))}
            </div>
            <Trilha className="mt-4 w-64 text-maresia" />
          </div>
        </div>
      </section>

      <section className="secao bg-papel">
        <div className="container-site">
          <h2 data-titulo className="titulo">
            Outros <em>temas</em>
          </h2>
          <div data-grupo className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {outros.map((t) => (
              <Link
                key={t.slug}
                to={`/temas/${t.slug}`}
                className="cartao group p-6 transition-[translate] duration-500 hover:-translate-y-1.5"
              >
                <Desenho nome={t.desenho} className="h-14 w-14 text-mar" />
                <h3 className="mt-4 text-[1.2rem]">{t.nome}</h3>
                <span className="mt-3 inline-flex items-center gap-2 text-[13.5px] font-semibold text-petroleo group-hover:gap-3">
                  Ver <IconeSeta />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ChamadaFinal mensagem={tema.mensagem} origem={`tema-${tema.slug}`} titulo="Quer conversar sobre isso?" />
    </div>
  );
}

export function PaginaAbordagem() {
  const ref = useRef<HTMLDivElement>(null);
  useRevelar(ref);
  return (
    <div ref={ref}>
      <Cabeca chapeu="Abordagem" intro={abordagemPagina.intro} desenho="espiral">
        {abordagemPagina.titulo}
      </Cabeca>
      <section className="secao bg-creme">
        <div className="container-site max-w-4xl">
          {abordagemPagina.blocos.map((b) => (
            <article key={b.titulo} className="grid gap-4 border-t border-linha py-9 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
              <h2 data-titulo className="text-[clamp(1.5rem,2.6vw,2rem)]">
                {b.titulo}
              </h2>
              <p data-reveal className="text-[1.04rem] text-tinta/85">
                {b.texto}
              </p>
            </article>
          ))}
          <p className="mt-6 border-t border-linha pt-6 text-[14px] text-suave">{aviso}</p>
        </div>
      </section>
      <ChamadaFinal mensagem={mensagens.geral} origem="abordagem" titulo="Vamos conversar sobre o que você precisa?" />
    </div>
  );
}

export function PaginaTreino() {
  const ref = useRef<HTMLDivElement>(null);
  useRevelar(ref);
  return (
    <div ref={ref}>
      <Cabeca chapeu={treino.chapeu} intro={treino.intro} desenho="constelacao">
        {treino.titulo[0]}
        <em>{treino.titulo[1]}</em>
      </Cabeca>

      <section className="secao bg-creme">
        <div data-grupo className="container-site grid gap-6 md:grid-cols-3">
          {treino.principios.map((p) => (
            <article key={p.nome} className="cartao p-8">
              <Desenho nome={p.desenho} desenhar className="h-16 w-16 text-mar" />
              <h2 className="mt-5 text-[1.4rem]">{p.nome}</h2>
              <p className="mt-3 text-[15.5px] text-suave">{p.texto}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="secao bg-papel">
        <div className="container-site max-w-2xl text-center">
          <h2 data-titulo className="titulo">
            {treino.avisoTitulo}
          </h2>
          <p data-reveal className="mx-auto mt-5 max-w-lg text-[14px] text-suave">
            {treino.aviso}
          </p>
          <div data-reveal className="mt-8">
            <BotaoWhats mensagem={mensagens.treino} origem="treino">
              {treino.botao}
            </BotaoWhats>
          </div>
        </div>
      </section>
    </div>
  );
}

export function PaginaPrivacidade() {
  const ref = useRef<HTMLDivElement>(null);
  useRevelar(ref);
  return (
    <div ref={ref}>
      <Cabeca chapeu="Privacidade" intro="Em poucas palavras: este site não pede cadastro e não guarda o que você digita." desenho="pedras">
        Como cuidamos dos seus dados
      </Cabeca>
      <section className="secao bg-creme">
        <div className="container-site prosa max-w-3xl">
          <h2>O que o site coleta</h2>
          <p>
            Este site não tem cadastro, não usa cookies de rastreamento e não grava o que você escreve na seção de contato.
            A única informação guardada no seu aparelho é um aviso temporário, na própria aba do navegador, de que a
            animação de abertura já foi exibida.
          </p>
          <h2>Contato pelo WhatsApp</h2>
          <p>
            Ao apertar um botão de WhatsApp, a mensagem abre no aplicativo do WhatsApp, que é um serviço de terceiros e tem
            a própria política de privacidade. Só segue para a psicóloga o que você decidir enviar.
          </p>
          <h2>Sigilo</h2>
          <p>
            Tudo o que for conversado em atendimento é protegido pelo sigilo profissional previsto no Código de Ética
            Profissional do Psicólogo. Evite enviar por mensagem detalhes muito íntimos antes da primeira conversa.
          </p>
          <h2>Links para outros sites</h2>
          <p>
            O site tem links para o Instagram e para o perfil no Doctoralia. Esses serviços têm regras próprias de
            privacidade.
          </p>
          <h2>Dúvidas</h2>
          <p>
            Para falar sobre os seus dados, chame no WhatsApp pelo botão do site. Registro profissional: {clinic.crp}.
          </p>
        </div>
      </section>
    </div>
  );
}

export function NaoEncontrada() {
  return (
    <section className="secao grao flex min-h-[80svh] items-center bg-papel pt-32">
      <div className="container-site text-center">
        <Desenho nome="lua" className="mx-auto h-28 w-28 text-mar" />
        <h1 className="mt-6 text-[clamp(2.2rem,5vw,3.6rem)]">Essa página se perdeu no céu</h1>
        <p className="mx-auto mt-4 max-w-md text-suave">O endereço pode ter mudado ou nunca ter existido. Vamos voltar ao começo?</p>
        <Link to="/" className="botao botao-cheio mt-8">
          Ir para o início
        </Link>
      </div>
    </section>
  );
}
