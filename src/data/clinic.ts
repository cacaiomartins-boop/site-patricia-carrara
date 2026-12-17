// Todos os textos, links e contatos do site ficam aqui. Para mudar algo, é só editar este arquivo.

export const clinic = {
  nome: "Patrícia Carrara",
  primeiroNome: "Patrícia",
  titulo: "Psicóloga",
  crp: "CRP 06/170253",
  crpLink: "https://cadastro.cfp.org.br/",
  // PENDENTE: confirmar com a Patrícia qual número usar no WhatsApp.
  // (81) 98108-2107 é o que o Doctoralia mostra para a teleconsulta.
  whatsapp: "5581981082107",
  whatsappVisivel: "(81) 98108-2107",
  email: "", // PENDENTE: ela não passou e-mail
  instagram: "https://www.instagram.com/psicologapatriciacarrara/",
  instagramUsuario: "@psicologapatriciacarrara",
  doctoralia: "https://www.doctoralia.com.br/patricia-carrara/psicologo/paulista2",
  youtube: "",
  siteUrl: "https://www.patriciacarrara.com.br",
  googleVerificacao: "2UeTwZ0hS9Dneg7FAUdSbNdr3t0cABKlh0TL_z8Gz4c", // Search Console
  foto: "/img/patricia-capa.webp",
  fotoPequena: "/img/patricia-capa-sm.webp",
  fotoSobre: "/img/patricia-sobre.webp", // segunda foto, usada na seção "Sobre"
  atende: "Online, de onde você estiver",
  // O Doctoralia mostra um consultório presencial em Hortolândia (Bewell). Ela disse que mora em
  // Recife, então o site está só online. PENDENTE: confirmar se ainda atende presencial.
};

export const mensagens = {
  geral: "Olá, Patrícia! Vim pelo seu site e gostaria de saber como funciona a primeira conversa.",
  treino: "Olá, Patrícia! Vi o treino cognitivo no seu site e gostaria de ser avisado(a) quando ficar pronto.",
  casal: "Olá, Patrícia! Vim pelo seu site e gostaria de conversar sobre terapia de casal.",
  adolescente: "Olá, Patrícia! Vim pelo seu site e gostaria de conversar sobre o atendimento de um(a) adolescente.",
};

export type DesenhoNome =
  | "constelacao"
  | "ondas"
  | "lua"
  | "dois"
  | "sol"
  | "pipa"
  | "pedras"
  | "balao"
  | "calendario"
  | "xicara"
  | "escada"
  | "espiral"
  | "coracao";

export const menu = [
  { rotulo: "Sobre", para: "/#sobre" },
  { rotulo: "Temas", para: "/#temas" },
  { rotulo: "Abordagem", para: "/#abordagem" },
  { rotulo: "Treino cognitivo", para: "/treino-cognitivo" },
  { rotulo: "Dúvidas", para: "/#duvidas" },
  { rotulo: "Contato", para: "/#contato" },
];

export const capa = {
  chapeu: "Psicóloga · Terapia online",
  titulo: ["Cada mente tem", "o seu próprio céu."],
  texto:
    "Terapia online para adolescentes, adultos, casais e idosos, com acolhimento especial para quem pensa, sente e aprende de um jeito diferente. Sem pressa e sem rótulo à força.",
  selo: "TERAPIA ONLINE · ESCUTA SEM PRESSA · ",
  cartoes: [
    { palavra: "Ansiedade", linha: "um respiro de cada vez" },
    { palavra: "Neurodiversidade", linha: "cada mente do seu jeito" },
    { palavra: "Relações", linha: "mais escuta, menos ruído" },
  ],
};

export const sobre = {
  chapeu: "Sobre mim",
  titulo: ["Prazer, eu sou a ", "Patrícia."],
  paragrafos: [
    "Sou psicóloga e atendo adolescentes, adultos, casais e idosos, com foco em acolhimento e cuidado emocional. Meu trabalho é integrativo: parte da Terapia Cognitivo-Comportamental e da Psicanálise, sempre com um olhar humanista. Antes do método, vem a pessoa.",
    "Além da graduação, estudei mediação de conflitos, desenvolvimento humano, regulação emocional, ansiedade, comportamento e comunicação. Acompanho quem se sente sobrecarregado, quem está atravessando uma fase difícil e quem é neurodivergente, e quer um espaço leve para ser quem é.",
  ],
  dados: [
    { rotulo: "Registro", valor: "CRP 06/170253" },
    { rotulo: "Formação", valor: "Psicologia, Universidade Paulista" },
    { rotulo: "Quem atendo", valor: "Adolescentes, adultos, casais e idosos" },
    { rotulo: "Onde", valor: "Online, de onde você estiver" },
  ],
  frases: ["Antes do método, a pessoa.", "No seu ritmo, sem pressa.", "Mente e corpo conversam."],
  linkDoctoralia: "Ver meu perfil no Doctoralia",
};

export const conversa = {
  chapeu: "Para começar",
  titulo: ["O que te trouxe ", "até aqui?"],
  texto:
    "Marque o que combina com você. Não é teste, não mede nada e não vira diagnóstico: só ajuda a começar a conversa sem precisar explicar tudo de uma vez.",
  privacidade: "O que você marca fica só nesta tela. Nada é salvo; vira uma mensagem que só segue se você apertar o botão.",
  pergunta1: "O que te trouxe até aqui?",
  dica1: "Pode marcar mais de uma.",
  opcoes: [
    "Ansiedade",
    "Tristeza ou desânimo",
    "Sobrecarga mental",
    "Atenção e foco",
    "Neurodivergência",
    "Autoestima",
    "Relacionamento ou casal",
    "Meu filho ou filha adolescente",
    "Alimentação emocional",
    "Luto ou mudanças",
    "Ainda não sei dizer",
  ],
  pergunta2: "Qual período costuma ser melhor para você?",
  periodos: ["Manhã", "Tarde", "Noite", "Ainda não sei"],
  pergunta3: "Pronto. É só abrir a conversa.",
};

export const espelho = {
  chapeu: "Talvez você se reconheça",
  titulo: ["Se algo disso ", "soa familiar"],
  frases: [
    "Minha cabeça não desliga, nem quando o corpo já pediu pausa.",
    "Começo mil coisas e a organização escapa pelos dedos.",
    "Sinto demais, ou de menos, e não sei explicar por quê.",
    "Me comparo com os outros e sempre saio perdendo.",
    "O cansaço emocional pesa no trabalho, em casa e nas relações.",
    "Queria que alguém entendesse sem eu precisar me explicar tanto.",
  ],
  legenda: "ponto a ponto, o céu se desenha",
  nota: "Reconhecer-se nestas frases não é diagnóstico. É só um ponto de partida para conversar.",
};

export const manifesto =
  "Ninguém precisa caber num molde para ser cuidado. Aqui, o seu jeito de pensar, sentir e aprender é o ponto de partida.";

export type Tema = {
  slug: string;
  nome: string;
  chamada: string;
  desenho: DesenhoNome;
  descricao: string;
  intro: string;
  sinais: string[];
  comoAjuda: string[];
  destaque?: { chapeu: string; titulo: string; texto: string };
  mensagem: string;
};

export const temas: Tema[] = [
  {
    slug: "ansiedade-e-panico",
    nome: "Ansiedade e pânico",
    chamada: "Quando a mente corre mais rápido que o corpo.",
    desenho: "ondas",
    descricao:
      "Terapia online para ansiedade, síndrome do pânico e estresse com a psicóloga Patrícia Carrara (CRP 06/170253): TCC, escuta acolhedora e ritmo seu.",
    intro:
      "A ansiedade pode aparecer como preocupação que não para, aperto no peito, sono ruim ou vontade de evitar tudo. Entender como ela funciona em você é o primeiro passo para ela deixar de mandar na sua rotina.",
    sinais: [
      "Pensamentos acelerados, com a cabeça sempre no pior cenário",
      "Corpo em alerta: coração disparado, tensão, falta de ar",
      "Dificuldade para dormir ou para descansar de verdade",
      "Evitar lugares, conversas ou decisões por medo",
      "Crises de pânico que chegam sem avisar",
    ],
    comoAjuda: [
      "Na terapia, a gente observa o que dispara a ansiedade, como o corpo reage e quais pensamentos sustentam o ciclo. Com a Terapia Cognitivo-Comportamental, você aprende ferramentas práticas, como respiração, reorganização de pensamentos e exposição gradual.",
      "Ao mesmo tempo, há espaço para entender de onde vem essa vigilância toda: histórias, cobranças e vínculos. Tudo no seu ritmo, sem forçar nada.",
    ],
    mensagem: "Olá, Patrícia! Vim pelo seu site e gostaria de conversar sobre ansiedade.",
  },
  {
    slug: "depressao-e-humor",
    nome: "Depressão e humor",
    chamada: "Quando tudo pesa e a energia some.",
    desenho: "lua",
    descricao:
      "Terapia online para depressão, tristeza persistente e oscilações de humor com a psicóloga Patrícia Carrara (CRP 06/170253).",
    intro:
      "Tristeza, desânimo e oscilações de humor cansam, e muita gente passa tempo demais achando que deveria dar conta sozinha. Você não precisa esperar piorar para pedir ajuda.",
    sinais: [
      "Perda de vontade e de prazer nas coisas que gostava",
      "Cansaço constante, mesmo sem ter feito muito",
      "Sentimento de culpa, vazio ou de ser um peso",
      "Mudanças fortes de humor ao longo do dia ou da semana",
      "Isolamento: fugir de pessoas e conversas",
    ],
    comoAjuda: [
      "A terapia oferece um lugar seguro para falar do que pesa, entender o que está por trás do desânimo e reconstruir, aos poucos, hábitos e relações que sustentam você.",
      "Quando necessário, o cuidado é feito junto com médicos. A terapia não substitui o acompanhamento médico, e juntos podemos pensar o que faz sentido para o seu caso.",
    ],
    mensagem: "Olá, Patrícia! Vim pelo seu site e gostaria de conversar sobre tristeza e desânimo.",
  },
  {
    slug: "neurodiversidade",
    nome: "Neurodiversidade",
    chamada: "TDAH, TEA, dislexia e discalculia, do seu jeito.",
    desenho: "constelacao",
    descricao:
      "Psicoterapia online para pessoas neurodivergentes (TDAH, TEA, dislexia, discalculia) com a psicóloga Patrícia Carrara (CRP 06/170253).",
    intro:
      "Quem é neurodivergente muitas vezes aprendeu a se esforçar em dobro para parecer 'normal'. Aqui o objetivo é outro: entender como a sua mente funciona e montar uma vida que funcione com ela, não contra ela.",
    sinais: [
      "Dificuldade de organização, de planejamento e de começar tarefas",
      "Sobrecarga com barulho, mudanças de rotina ou muita gente",
      "Sensação de ser 'demais' ou 'de menos' para os outros",
      "Cansaço de mascarar o próprio jeito de ser",
      "Dificuldades na leitura, na escrita ou nos números que ninguém explicou",
    ],
    comoAjuda: [
      "Na terapia, a gente mapeia os seus pontos fortes e os seus pontos de sobrecarga, cria estratégias práticas para a rotina e trabalha a autoestima que foi ferida por tanta cobrança.",
      "O espaço é pensado para ser leve: sem pressão, sem testes que assustam e com respeito ao seu tempo. Quando for útil, uma avaliação psicológica pode entrar no processo, e o diagnóstico médico segue com o médico.",
    ],
    mensagem: "Olá, Patrícia! Vim pelo seu site e gostaria de conversar sobre neurodivergência.",
  },
  {
    slug: "casais-e-relacoes",
    nome: "Casais e relações",
    chamada: "Mais escuta, menos ruído entre vocês.",
    desenho: "dois",
    descricao:
      "Terapia de casal e dos relacionamentos, online, com a psicóloga Patrícia Carrara (CRP 06/170253): comunicação, mediação e cuidado.",
    intro:
      "Nem todo conflito é sinal de que o amor acabou. Muitas vezes é só falta de um espaço seguro para ouvir e ser ouvido. A terapia de casal e a mediação de conflitos ajudam a mudar o jeito de conversar.",
    sinais: [
      "Discussões que repetem sempre o mesmo roteiro",
      "Distanciamento: conviver sem se encontrar",
      "Ciúmes, desconfiança ou mágoas que não se resolvem",
      "Dificuldade de se separar, ou de se reorganizar depois do fim",
      "Relações que machucam, com abuso emocional ou muita dependência",
    ],
    comoAjuda: [
      "Com a terapia de casal, cada pessoa tem espaço para falar e ser ouvida sem julgamento. Trabalhamos comunicação, acordos e padrões que se repetem, com a mediação de conflitos como apoio.",
      "Se você prefere começar sozinho(a), também é possível: a terapia individual ajuda a entender o seu papel nas relações e a fazer escolhas com mais clareza.",
    ],
    mensagem: "Olá, Patrícia! Vim pelo seu site e gostaria de conversar sobre relacionamento.",
  },
  {
    slug: "autoestima-e-emocoes",
    nome: "Autoestima e emoções",
    chamada: "Inclui alimentação emocional e pós-bariátrica.",
    desenho: "sol",
    descricao:
      "Terapia online para autoestima, regulação emocional, alimentação emocional e pós-bariátrica com a psicóloga Patrícia Carrara.",
    intro:
      "Quando a voz interna é dura demais, tudo custa mais: dizer não, pedir ajuda, se olhar no espelho. Dá para aprender a lidar de outro jeito com o que se sente, inclusive à mesa.",
    sinais: [
      "Autocrítica pesada e sensação de nunca ser suficiente",
      "Dificuldade de dizer não ou de colocar limites",
      "Comer para acalmar, para comemorar ou para anestesiar",
      "Altos e baixos depois da cirurgia bariátrica",
      "Crenças antigas que ainda mandam em você ('eu não consigo')",
    ],
    comoAjuda: [
      "A terapia ajuda a identificar o que se sente antes de agir no automático, a reconhecer crenças que limitam e a construir uma relação mais gentil consigo e com a comida.",
      "No pós-bariátrico e na alimentação emocional, o trabalho psicológico caminha ao lado do acompanhamento de médicos e nutricionistas.",
    ],
    mensagem: "Olá, Patrícia! Vim pelo seu site e gostaria de conversar sobre autoestima e emoções.",
  },
  {
    slug: "adolescentes-e-familias",
    nome: "Adolescentes e famílias",
    chamada: "Com orientação para os pais.",
    desenho: "pipa",
    descricao:
      "Psicoterapia online para adolescentes e orientação aos pais com a psicóloga Patrícia Carrara (CRP 06/170253).",
    intro:
      "A adolescência mistura mudança de corpo, de turma e de cobrança. Muitos jovens se calam, e muitas famílias não sabem como ajudar. A terapia abre um espaço só para o adolescente, e a orientação cuida do que acontece em casa.",
    sinais: [
      "Isolamento, irritação ou mudanças bruscas de comportamento",
      "Dificuldade na escola, na atenção ou em se organizar",
      "Bullying, timidez, medo de ser julgado",
      "Conflitos frequentes com a família",
      "Pais sem saber como ajudar sem invadir",
    ],
    comoAjuda: [
      "O adolescente tem sessões próprias, com sigilo e respeito. Quando faz sentido, os pais também são ouvidos e orientados, para que a casa vire um lugar de apoio, não de cobrança.",
      "O atendimento é online, o que costuma deixar o jovem mais à vontade, no próprio quarto, no próprio ritmo.",
    ],
    mensagem: "Olá, Patrícia! Vim pelo seu site e gostaria de conversar sobre o atendimento de um(a) adolescente.",
  },
  {
    slug: "dores-cronicas",
    nome: "Dores crônicas",
    chamada: "Quando a dor já virou parte da rotina.",
    desenho: "pedras",
    descricao:
      "Terapia online para quem convive com dores crônicas e doenças psicossomáticas, com a psicóloga Patrícia Carrara (CRP 06/170253), ao lado do acompanhamento médico.",
    intro:
      "Dor que não passa cansa o corpo e também a cabeça. Estresse, ansiedade e emoções guardadas podem influenciar o jeito como a dor é sentida e vivida. A terapia ajuda a cuidar dessa parte, sempre junto com o acompanhamento médico.",
    sinais: [
      "Dores que voltam ou persistem, mesmo depois de exames e tratamentos",
      "Sintomas que pioram em fases de estresse, ansiedade ou sobrecarga",
      "Sono ruim, cansaço e tensão no corpo todo",
      "Medo de que a dor limite o trabalho, as relações ou os planos",
      "Sensação de não ser levado(a) a sério por viver algo que ninguém vê",
    ],
    comoAjuda: [
      "Quando o corpo adoece junto com as emoções (as chamadas doenças psicossomáticas), a terapia ajuda a entender essa ligação: o que você sente no corpo, o que acontece na sua vida e como uma coisa influencia a outra. Ela caminha ao lado do acompanhamento médico, nunca no lugar dele.",
    ],
    destaque: {
      chapeu: "Abordagem",
      titulo: "7 Curas (7Healings)",
      texto:
        "Metodologia integrativa criada pela Dra. Roberta Rocco que busca a origem emocional dos sintomas. A partir das memórias registradas no corpo desde a gestação, a técnica identifica e libera traumas e conflitos que geram ansiedade, dores, insônia e outros desequilíbrios, ativando a autocura natural do corpo.",
    },
    mensagem: "Olá, Patrícia! Vim pelo seu site e gostaria de conversar sobre dores crônicas.",
  },
];

export const outrosTemas = [
  "Doenças psicossomáticas",
  "Estresse e sobrecarga mental",
  "Processos de luto",
  "Divórcio e términos",
  "Procrastinação",
  "Impulsividade e raiva",
  "Relacionamento abusivo",
  "Crenças limitantes",
  "Idosos",
  "Orientação profissional",
];

export const abordagem = {
  chapeu: "Como eu trabalho",
  titulo: ["Um jeito integrativo ", "de cuidar"],
  texto:
    "Não existe uma fórmula única. Combino o que a ciência e a clínica têm de melhor, de acordo com o que você precisa em cada fase.",
  cartoes: [
    {
      nome: "TCC",
      desenho: "escada" as DesenhoNome,
      frase: "Pensamentos, emoções e comportamentos se alimentam entre si. Aprendemos juntos a mudar o que pesa, passo a passo.",
    },
    {
      nome: "Psicanálise",
      desenho: "espiral" as DesenhoNome,
      frase: "Espaço para o que ainda não tem palavra: histórias, vínculos e padrões que se repetem sem a gente perceber.",
    },
    {
      nome: "Olhar humanista",
      desenho: "coracao" as DesenhoNome,
      frase: "Você é quem mais entende de você. Eu acompanho sem julgar, sem pressa e sem rótulo à força.",
    },
  ],
  nota: "Também observo como emoções e corpo conversam: tensões, dores e cansaço muitas vezes carregam o que sentimos. Isso nunca substitui o acompanhamento médico, e não prometo cura nem prazo.",
  link: "Entender melhor a abordagem",
};

export const abordagemPagina = {
  titulo: "Uma terapia que olha para a pessoa inteira",
  intro:
    "Integrativa quer dizer que eu não me prendo a uma única ferramenta. A escolha vem do que faz sentido para você, com base em estudos e na prática clínica.",
  blocos: [
    {
      titulo: "Terapia Cognitivo-Comportamental (TCC)",
      texto:
        "A TCC parte da ideia de que o jeito como interpretamos as situações influencia o que sentimos e fazemos. Trabalhamos com registros, experimentos e treino de habilidades, sempre combinados com você. É muito usada em ansiedade, depressão e dificuldades de organização e atenção.",
    },
    {
      titulo: "Psicanálise",
      texto:
        "Aqui a escuta vai um pouco mais fundo: o que se repete na sua história, nas suas relações e nos seus sonhos. Não há resposta pronta; o sentido vai sendo construído na conversa.",
    },
    {
      titulo: "Olhar humanista",
      texto:
        "É o que amarra tudo: respeito pelo seu tempo, por quem você é e pelas suas escolhas. Você não é um caso, é uma pessoa.",
    },
    {
      titulo: "Mente e corpo",
      texto:
        "O corpo fala. Dores, tensões e cansaço podem estar ligados ao que a gente vive e sente, e vale escutar isso com cuidado. Esse olhar integrativo convive com o acompanhamento médico e nunca o substitui. Também não prometo cura nem prazo: cada pessoa tem o seu tempo.",
    },
  ],
};

export const etapas = {
  chapeu: "Como funciona",
  titulo: ["Começar é mais simples ", "do que parece"],
  passos: [
    { nome: "Você chama", texto: "Uma mensagem no WhatsApp, sem formulário e sem compromisso.", desenho: "balao" as DesenhoNome },
    { nome: "A gente conversa", texto: "Contamos o que te trouxe até aqui e tiramos as dúvidas.", desenho: "xicara" as DesenhoNome },
    { nome: "Combinamos o ritmo", texto: "Dia, horário e formato, de um jeito que caiba na sua rotina.", desenho: "calendario" as DesenhoNome },
    { nome: "Seguimos juntos", texto: "Ajustando o caminho sempre que for preciso.", desenho: "escada" as DesenhoNome },
  ],
};

export const online = {
  chapeu: "Atendimento online",
  titulo: ["Do seu canto, ", "no seu ritmo"],
  itens: [
    { nome: "Por vídeo, com privacidade", texto: "Basta um lugar tranquilo, um celular ou computador e internet." },
    { nome: "Sem deslocamento", texto: "Menos tempo no trânsito, mais energia para a sessão. Atendo de onde você estiver." },
    { nome: "O mesmo cuidado", texto: "Escuta atenta, sigilo profissional e a mesma qualidade de uma sessão presencial." },
  ],
};

export const treinoChamada = {
  chapeu: "Em breve",
  titulo: ["Treino cognitivo ", "sem pressão"],
  texto:
    "Estou preparando um espaço de atividades leves para treinar atenção, percepção e memória, pensado para quem é neurodivergente e para crianças e adultos que odeiam teste. Ainda está em construção.",
  botao: "Conhecer a ideia",
};

export const treino = {
  chapeu: "Em construção",
  titulo: ["Treino cognitivo, ", "sem ansiedade"],
  intro:
    "Muitas plataformas de treino cognitivo deixam a pessoa mais ansiosa do que já estava: testes, cronômetro, nota. Estou construindo outra coisa, um espaço para brincar e se desenvolver no seu ritmo.",
  principios: [
    { nome: "Entra quem quer", texto: "Nada de teste obrigatório na porta. Você escolhe se quer participar e no seu ritmo.", desenho: "dois" as DesenhoNome },
    { nome: "Cores calmas, com um toque de alegria", texto: "Nem sem graça, nem colorido demais: um equilíbrio pensado para quem se confunde ou se sobrecarrega fácil.", desenho: "sol" as DesenhoNome },
    { nome: "Atenção, percepção e memória", texto: "Atividades curtas e leves, para crianças e adultos, que treinam o que você quiser fortalecer.", desenho: "constelacao" as DesenhoNome },
  ],
  avisoTitulo: "Em breve por aqui",
  aviso:
    "Esse espaço é complementar e não substitui a terapia nem avaliação profissional. Ainda está em construção: o conteúdo e a data de lançamento serão avisados por aqui e pelo Instagram.",
  botao: "Quero ser avisado(a)",
};

export const faq = [
  {
    p: "Como é a primeira conversa?",
    r: "É um bate-papo tranquilo, por vídeo. Você conta o que te trouxe, eu explico como trabalho e combinamos se faz sentido seguir. Sem pressão e sem compromisso de continuar.",
  },
  {
    p: "O atendimento online funciona mesmo?",
    r: "Funciona, e muita gente se sente mais à vontade em casa. Você só precisa de um lugar tranquilo e uma internet estável. Se a conexão cair, a gente retoma.",
  },
  {
    p: "Você atende adolescentes e casais?",
    r: "Sim. Atendo adolescentes, com orientação aos pais quando faz sentido, e também terapia de casal. Para casais, o primeiro contato costuma incluir os dois, mas dá para começar por uma pessoa.",
  },
  {
    p: "Atende pessoas neurodivergentes?",
    r: "Atendo, e esse é um cuidado especial do meu trabalho. O espaço é pensado para ser leve, sem pressão e com respeito ao seu ritmo. Uma avaliação psicológica pode fazer parte do processo quando for útil; o diagnóstico médico segue com o médico.",
  },
  {
    p: "Com que frequência são as sessões?",
    r: "Combinamos juntos, de acordo com o que você precisa e com a sua rotina. O ritmo pode mudar ao longo do caminho.",
  },
  {
    p: "Aceita planos de saúde? E os valores?",
    r: "Atendo somente particular. Os valores e as formas de pagamento eu passo pelo WhatsApp, quando a gente conversar sobre o formato que combina com você.",
  },
  {
    p: "O que eu converso fica em sigilo?",
    r: "Sim. Tudo o que você compartilha é protegido pelo sigilo profissional previsto no Código de Ética da Psicologia.",
  },
  {
    p: "O que é o treino cognitivo?",
    r: "É um espaço de atividades leves que estou construindo, para treinar atenção, percepção e memória sem teste e sem cobrança. Ainda não está no ar, mas você pode conhecer a ideia no menu.",
  },
];

export const contato = {
  chapeu: "Contato",
  titulo: ["Vamos conversar, ", "sem pressão?"],
  texto: "Escreva do jeito que for mais fácil. Eu respondo assim que puder, e a primeira conversa não compromete você com nada.",
  periodos: ["Manhã", "Tarde", "Noite"],
  aviso: "Nada que você digitar aqui é salvo no site. Ao apertar o botão, a mensagem abre no seu WhatsApp para você revisar e enviar.",
};

export const aviso =
  "Conteúdo educativo: não substitui avaliação individual nem constitui diagnóstico. Em sofrimento intenso ou risco, ligue 188 (CVV) ou 192 (SAMU).";
