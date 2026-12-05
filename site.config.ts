// Configuração única do site (padrão UC Site Kit, protocolo v5).
// Tudo que muda de um cliente para outro mora aqui. Componentes não têm texto fixo de cliente.
// Valores públicos apenas: segredos (token CAPI etc.) ficam só nas variáveis da Vercel.

export type Contato = {
  slug: string; // vira o parâmetro "unidade" do evento
  nome: string;
  whatsapp: string; // só números, com 55 e DDD
  whatsappExibicao: string;
  mensagem: string;
};

export type Foto = { src: string; alt: string; largura: number; altura: number };

export const site = {
  slug: "ma-fisioterapia", // igual ao slug em public.sites
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.mafisioterapia.com.br",
  nome: "MA Fisioterapia & Saúde",
  nomeCompleto: "MA Fisioterapia Esportiva & Saúde",
  marcaAssinatura: "Fisioterapia Inteligente",
  cidade: "Porto Velho",
  uf: "RO",
  instagram: "https://www.instagram.com/ma_fisioterapiaesaude/",
  instagramHandle: "@ma_fisioterapiaesaude",

  endereco: {
    linha1: "Rua Marechal Deodoro, 3225",
    linha2: "Olaria, Porto Velho, RO",
    cep: "76801-266",
    mapaEmbed:
      "https://maps.google.com/maps?q=M+A+Fisioterapia+Esportiva+%26+Sa%C3%BAde,+R.+Mal.+Deodoro,+3225,+Olaria,+Porto+Velho&hl=pt-BR&z=16&output=embed",
    mapaLink: "https://www.google.com/maps/search/?api=1&query=M+A+Fisioterapia+Esportiva+%26+Sa%C3%BAde+Porto+Velho",
    latitude: -8.7525687,
    longitude: -63.901535,
  },

  horarios: [
    { dias: "Segunda a sexta", horas: "6h às 20h" },
    { dias: "Sábado", horas: "8h às 12h" },
    { dias: "Domingo", horas: "Fechado" },
  ],

  google: {
    nota: "5,0",
    avaliacoes: 44,
    link: "https://www.google.com/maps/search/?api=1&query=M+A+Fisioterapia+Esportiva+%26+Sa%C3%BAde+Porto+Velho",
  },

  responsavelTecnico: "Magno Araújo, fisioterapeuta, Crefito 18 209800-F",

  seo: {
    titulo: "Fisioterapia em Porto Velho | MA Fisioterapia & Saúde",
    descricao:
      "Fisioterapia ortopédica e esportiva no Olaria, em Porto Velho. Avaliação completa e plano individualizado para coluna, joelho, ombro e pós-operatório.",
    imagem: "/fotos/og.jpg", // 1200x630
  },

  contatos: [
    {
      slug: "principal",
      nome: "MA Fisioterapia & Saúde",
      whatsapp: "5569999382001",
      whatsappExibicao: "(69) 99938-2001",
      mensagem: "Olá! Vim pelo site e quero agendar uma avaliação.",
    },
  ] satisfies Contato[],

  menu: [
    { rotulo: "Tratamentos", alvo: "dores" },
    { rotulo: "Como funciona", alvo: "metodo" },
    { rotulo: "Avaliações", alvo: "avaliacoes" },
    { rotulo: "Equipe", alvo: "equipe" },
    { rotulo: "Onde estamos", alvo: "contato" },
  ],

  hero: {
    tituloAntes: "Fisioterapia que trata",
    tituloDestaque: "a causa",
    tituloDepois: "da sua dor",
    texto:
      "Avaliação completa, plano individualizado e evolução acompanhada de perto. Para você voltar a treinar, trabalhar e dormir sem dor.",
    cta: "Agendar avaliação",
    apoio: "Atendimento particular no Olaria, em Porto Velho",
    foto: { src: "/fotos/equipe-preto.jpg", alt: "Equipe de fisioterapeutas da MA Fisioterapia & Saúde", largura: 1600, altura: 1028 },
  },

  provas: [
    { valor: "5,0 no Google", texto: "44 avaliações de pacientes" },
    { valor: "Das 6h às 20h", texto: "de segunda a sexta, e sábado de manhã" },
    { valor: "Plano individual", texto: "cada sessão com um objetivo" },
  ],

  dores: {
    titulo: "O que trouxe você até aqui?",
    texto: "Tratamos dor e lesão em qualquer fase: do primeiro incômodo ao retorno ao esporte.",
    itens: [
      { titulo: "Coluna e quadril", texto: "Lombar travada, dor que desce para a perna, dor para dormir ou para levantar da cama." },
      { titulo: "Joelho e LCA", texto: "Dor para subir escada, correr ou agachar e reabilitação depois da reconstrução do ligamento." },
      { titulo: "Ombro e cotovelo", texto: "Dor para levantar o braço, tendinopatias e epicondilite que não melhoram com repouso." },
      { titulo: "Pós-operatório", texto: "Reabilitação fase a fase, começando no primeiro dia depois da cirurgia." },
      { titulo: "Lesão no esporte", texto: "Corrida, futebol, jiu-jitsu, crossfit: tratar a lesão e voltar a competir com segurança." },
      { titulo: "Programa 50+", texto: "Força, equilíbrio e mobilidade para manter a independência e a disposição." },
    ],
    cta: "Falar sobre o meu caso",
  },

  metodo: {
    titulo: "Resultado não é sorte. É método.",
    texto: "Nada de improviso nem de protocolo pronto. A dor é só o alarme: nosso trabalho é encontrar o que está por trás dela e resolver.",
    passos: [
      {
        titulo: "Avaliação detalhada",
        texto: "Ouvimos sua história, testamos o movimento e, quando faz sentido, analisamos sua pisada na baropodometria.",
      },
      {
        titulo: "Causa real",
        texto: "Muitas vezes a dor no joelho vem do quadril ou do pé. Procuramos o que sobrecarrega a região.",
      },
      {
        titulo: "Plano individualizado",
        texto: "Cada sessão tem um objetivo. Nada de protocolo pronto repetido para todo mundo.",
      },
      {
        titulo: "Evolução medida",
        texto: "A progressão acompanha a sua evolução, até você voltar a fazer o que gosta.",
      },
    ],
    foto: { src: "/fotos/avaliacao-joelho.jpg", alt: "Fisioterapeuta avaliando o joelho de outro profissional da equipe", largura: 1064, altura: 1600 },
  },

  publicos: [
    {
      titulo: "Atletas",
      texto: "Prevenção de lesões, reabilitação esportiva e retorno ao jogo com critério. Já cuidamos de atletas de alto rendimento.",
      foto: { src: "/fotos/selecao.jpg", alt: "Equipe da clínica com atletas e uma camisa da seleção", largura: 720, altura: 1280 },
    },
    {
      titulo: "Programa 50+",
      texto: "Exercícios funcionais para força, equilíbrio e postura, com acompanhamento contínuo da evolução.",
      foto: { src: "/fotos/50-mais2.jpg", alt: "Paciente do Programa 50+ fazendo exercício de step com o fisioterapeuta", largura: 720, altura: 1280 },
    },
    {
      titulo: "Dor do dia a dia",
      texto: "Para quem trabalha sentado, carrega peso ou acorda com dor e já acha que isso é normal.",
      foto: { src: "/fotos/avaliacao.jpg", alt: "Paciente em consulta de avaliação com o fisioterapeuta", largura: 720, altura: 1280 },
    },
  ],

  recursos: {
    titulo: "Recursos que entram no seu tratamento",
    texto: "A técnica é escolhida a partir da avaliação, nunca o contrário.",
    // Imagens provisórias de banco (Unsplash) até chegarem as fotos reais da clínica.
    aviso: "Imagens ilustrativas.",
    itens: [
      { titulo: "Terapia manual", texto: "Técnicas com as mãos para devolver mobilidade às articulações e aliviar a dor.", foto: "https://images.unsplash.com/photo-1649751361457-01d3a696c7e6" },
      { titulo: "Liberação miofascial", texto: "Solta as tensões de músculos e fáscias que limitam o movimento.", foto: "https://images.unsplash.com/photo-1617952986600-802f965dcdbc" },
      { titulo: "Dry needling", texto: "Agulhas finas nos pontos de tensão muscular para reduzir dor e rigidez.", foto: "https://images.unsplash.com/photo-1598555763574-dca77e10427e" },
      { titulo: "Eletroacupuntura", texto: "Agulhas com um estímulo elétrico leve para ajudar no controle da dor.", foto: "https://images.unsplash.com/photo-1745327883389-17150e99dcf7" },
      { titulo: "Laserterapia", texto: "Luz de baixa intensidade que auxilia a recuperação dos tecidos.", foto: "https://images.unsplash.com/photo-1700760934166-4c766d708139" },
      { titulo: "Recovery", texto: "Recuperação planejada entre os treinos para reduzir a fadiga acumulada.", foto: "https://images.unsplash.com/photo-1598979073157-69186ee3338b" },
      { titulo: "Baropodometria", texto: "Mapa de pressão da pisada para entender como o seu pé distribui a carga.", foto: "https://images.unsplash.com/photo-1496863675676-fd9377f087ba" },
      { titulo: "Exercício terapêutico", texto: "Fortalecimento e controle de movimento prescritos para o seu caso.", foto: "https://images.unsplash.com/photo-1645005513713-9e2b92a687d3" },
      { titulo: "Prevenção de lesões", texto: "Preparar o corpo para a carga do esporte antes que a dor apareça.", foto: "https://images.unsplash.com/photo-1609113160023-4e31f3765fd7" },
    ],
  },

  avaliacoes: {
    titulo: "Quem passou por aqui, recomenda",
    itens: [
      {
        nome: "Diogo L.",
        texto:
          "Cheguei à clínica em uma condição extremamente delicada, com dificuldade significativa para caminhar (...) consegui retornar à deambulação normal, sem dores.",
      },
      {
        nome: "Fabiana P.",
        texto: "O ambiente é super organizado, familiar e acolhedor, daqueles lugares em que a gente se sente bem de verdade.",
      },
      {
        nome: "Talvanny",
        texto:
          "Os fisioterapeutas desenvolveram um conhecimento profundo e uma abordagem personalizada para o meu tratamento, adaptando as sessões às minhas necessidades específicas.",
      },
      {
        nome: "Geisi G.",
        texto: "Combina estrutura impecável, profissionais altamente qualificados e atendimento humanizado.",
      },
      {
        nome: "Alysson L.",
        texto: "A clínica demonstra seriedade, profissionalismo e alto nível em todos os detalhes.",
      },
      {
        nome: "Carlos T.",
        texto: "Melhor clínica de fisioterapia de Porto Velho! Magno é diferenciado!",
      },
    ],
    rodape: "Trechos de avaliações reais publicadas no Google.",
  },

  equipe: {
    titulo: "Uma equipe que joga junto",
    texto:
      "Fisioterapeutas liderados por Magno Araújo, com formação contínua em terapia manual e fisioterapia esportiva. Atendemos do infantil ao idoso, passando por quem vive do esporte.",
    assinatura: "É como chamamos o nosso jeito de trabalhar: ciência, avaliação e acompanhamento de perto, do primeiro dia até a alta.",
    fotos: [
      { src: "/fotos/equipe-sentados.jpg", alt: "Equipe da MA Fisioterapia & Saúde reunida", largura: 1067, altura: 1600 },
      { src: "/fotos/equipe-avaliacao-costas.jpg", alt: "Fisioterapeuta avaliando a coluna de um colega da equipe", largura: 1067, altura: 1600 },
      { src: "/fotos/avaliacao-ombro.jpg", alt: "Fisioterapeutas da equipe em teste de ombro", largura: 1067, altura: 1600 },
      { src: "/fotos/equipe-descontraida.jpg", alt: "Equipe em momento descontraído durante o ensaio", largura: 1067, altura: 1600 },
    ] satisfies Foto[],
    fotoLarga: { src: "/fotos/equipe-branco.jpg", alt: "Equipe da clínica com uniforme branco", largura: 1600, altura: 1066 },
  },

  duvidas: {
    titulo: "Dúvidas frequentes",
    itens: [
      {
        pergunta: "Como funciona a primeira consulta?",
        resposta:
          "Tudo começa pela avaliação fisioterapêutica: conversa sobre o seu histórico, testes de movimento e, quando indicado, análise da pisada. Ao final você sai com o plano de tratamento.",
      },
      {
        pergunta: "Vocês atendem quem não é atleta?",
        resposta: "Sim. Atendemos do infantil ao idoso. Atletas são parte do nosso dia a dia, mas não são os únicos.",
      },
      {
        pergunta: "Quais são os horários?",
        resposta: "De segunda a sexta, das 6h às 20h, e aos sábados, das 8h às 12h. Os horários das sessões são combinados com você.",
      },
      {
        pergunta: "Como faço para agendar?",
        resposta: "Chame no WhatsApp pelo botão desta página. A equipe responde e encontra o melhor horário para a sua avaliação.",
      },
    ],
  },

  final: {
    titulo: "Sua dor tem causa. Vamos encontrar.",
    texto: "Agende sua avaliação e saia com um plano feito para você.",
    cta: "Agendar pelo WhatsApp",
  },

  textos: {
    privacidade: "Política de privacidade",
    voltar: "Voltar ao site",
    contatoTitulo: "Onde estamos",
    rotas: "Abrir no Google Maps",
    verGoogle: "Ver avaliações no Google",
    desenvolvidoPor: "Site por Universo Criativo",
  },

  rastreamento: {
    gtmId: process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-KLFVKR7D", // contêiner do domínio (Ads Contato, GA4 G-QX964CE9RG e pixel Meta entram no GTM)
    supabaseUrl: "https://anxsufrmcomoxhiuyhml.supabase.co",
    supabaseChavePublica: "sb_publishable_pdqPU9VB0dRCgU-_kMPAhA_zp1uR5Az",
  },
} as const;
