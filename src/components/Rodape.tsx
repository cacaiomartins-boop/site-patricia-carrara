import { Link } from "react-router";
import { aviso, clinic, menu, temas } from "../data/clinic";
import { Marca } from "./art/Marca";
import { Ancora } from "./Ancora";
import { IconeInstagram } from "./Icones";

export function Rodape() {
  return (
    <footer id="rodape" data-esconde-whats className="bg-noite pb-28 pt-16 text-creme/80 sm:pb-12">
      <div className="container-site">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3 text-creme">
              <Marca className="h-10 w-10" />
              <span className="font-serif text-[1.6rem] leading-none">{clinic.nome}</span>
            </div>
            <p className="mt-4 max-w-sm text-[15px]">
              {clinic.titulo} · {clinic.crp}
              <br />
              Terapia online para adolescentes, adultos, casais e idosos.
            </p>
            <a
              href={clinic.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-[15px] text-creme transition-colors hover:text-mel"
            >
              <IconeInstagram className="h-5 w-5" />
              {clinic.instagramUsuario}
            </a>
          </div>

          <nav aria-label="Rodapé">
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-mel">Navegar</p>
            <ul className="mt-4 space-y-2 text-[15px]">
              {menu.map((m) => (
                <li key={m.rotulo}>
                  <Ancora para={m.para} className="transition-colors hover:text-mel">
                    {m.rotulo}
                  </Ancora>
                </li>
              ))}
              <li>
                <Link to="/privacidade" className="transition-colors hover:text-mel">
                  Privacidade
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Temas">
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-mel">Temas</p>
            <ul className="mt-4 space-y-2 text-[15px]">
              {temas.map((t) => (
                <li key={t.slug}>
                  <Link to={`/temas/${t.slug}`} className="transition-colors hover:text-mel">
                    {t.nome}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 border-t border-creme/12 pt-6 text-[13px] leading-relaxed text-creme/60">
          <p>{aviso}</p>
          <p className="mt-2">
            © {new Date().getFullYear()} {clinic.nome}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
