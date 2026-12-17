import { clinic, faq, temas } from "../data/clinic";

type Meta = { titulo: string; descricao: string; indexar: boolean };

const padrao: Meta = {
  titulo: "Psicóloga Patrícia Carrara | Terapia online (CRP 06/170253)",
  descricao:
    "Psicoterapia online com a psicóloga Patrícia Carrara (CRP 06/170253): TCC, psicanálise e olhar humanista, para adolescentes, adultos, casais e idosos, com acolhimento a pessoas neurodivergentes.",
  indexar: true,
};

export function metaDe(rota: string): Meta {
  if (rota === "/abordagem")
    return {
      titulo: "Abordagem integrativa: TCC, psicanálise e olhar humanista | Patrícia Carrara",
      descricao:
        "Entenda como a psicóloga Patrícia Carrara trabalha: Terapia Cognitivo-Comportamental, psicanálise e um olhar humanista, sempre no ritmo de cada pessoa.",
      indexar: true,
    };
  if (rota === "/treino-cognitivo")
    return {
      titulo: "Treino cognitivo leve, sem ansiedade (em breve) | Patrícia Carrara",
      descricao:
        "Um espaço de atividades leves para treinar atenção, percepção e memória, pensado para pessoas neurodivergentes. Em construção pela psicóloga Patrícia Carrara.",
      indexar: true,
    };
  if (rota === "/privacidade")
    return {
      titulo: "Privacidade | Patrícia Carrara",
      descricao: "Como este site trata os seus dados: sem cadastro, sem rastreadores e com contato só pelo WhatsApp.",
      indexar: true,
    };
  const tema = temas.find((t) => rota === `/temas/${t.slug}`);
  if (tema)
    return { titulo: `${tema.nome}: terapia online | Patrícia Carrara`, descricao: tema.descricao, indexar: true };
  if (rota === "/404") return { titulo: "Página não encontrada | Patrícia Carrara", descricao: padrao.descricao, indexar: false };
  return padrao;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const json = (o: unknown) => JSON.stringify(o).replace(/</g, "\\u003c");

export function headDe(rota: string): string {
  const m = metaDe(rota);
  const base = clinic.siteUrl;
  const url = base && m.indexar ? `${base}${rota === "/" ? "" : rota}` : "";
  const linhas = [
    `<title>${esc(m.titulo)}</title>`,
    `<meta name="description" content="${esc(m.descricao)}" />`,
  ];
  if (clinic.googleVerificacao)
    linhas.push(`<meta name="google-site-verification" content="${esc(clinic.googleVerificacao)}" />`);
  if (!m.indexar) linhas.push(`<meta name="robots" content="noindex" />`);
  if (url) linhas.push(`<link rel="canonical" href="${url}" />`);
  linhas.push(
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:title" content="${esc(m.titulo)}" />`,
    `<meta property="og:description" content="${esc(m.descricao)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`
  );
  if (url) linhas.push(`<meta property="og:url" content="${url}" />`);
  if (base) {
    linhas.push(`<meta property="og:image" content="${base}/og.jpg" />`, `<meta name="twitter:image" content="${base}/og.jpg" />`);
  }

  if (rota === "/") {
    const negocio: Record<string, unknown> = {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: `${clinic.titulo} ${clinic.nome}`,
      description: padrao.descricao,
      telephone: `+${clinic.whatsapp}`,
      availableLanguage: "pt-BR",
      areaServed: { "@type": "Country", name: "Brasil" },
      employee: { "@id": `${base}/#pessoa` },
      knowsAbout: ["Ansiedade", "Neurodiversidade", "Terapia de casal", "Terapia Cognitivo-Comportamental", "Psicanálise"],
      sameAs: [clinic.instagram, clinic.doctoralia],
    };
    if (base) {
      negocio.url = base;
      negocio.image = `${base}/og.jpg`;
      negocio["@id"] = `${base}/#negocio`;
    }
    const pessoa: Record<string, unknown> = {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${base}/#pessoa`,
      name: clinic.nome,
      jobTitle: clinic.titulo,
      identifier: clinic.crp,
      url: base,
      image: `${base}${clinic.foto}`,
      telephone: `+${clinic.whatsapp}`,
      worksFor: { "@id": `${base}/#negocio` },
      sameAs: [clinic.instagram, clinic.doctoralia],
    };
    const perguntas = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.p,
        acceptedAnswer: { "@type": "Answer", text: f.r },
      })),
    };
    linhas.push(
      `<script type="application/ld+json">${json(negocio)}</script>`,
      `<script type="application/ld+json">${json(pessoa)}</script>`,
      `<script type="application/ld+json">${json(perguntas)}</script>`
    );
  } else if (m.indexar && base) {
    const migalhas = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: base },
        { "@type": "ListItem", position: 2, name: m.titulo.split(" | ")[0].split(":")[0], item: url },
      ],
    };
    linhas.push(`<script type="application/ld+json">${json(migalhas)}</script>`);
  }
  return linhas.join("\n    ");
}
