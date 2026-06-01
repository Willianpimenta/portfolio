export const content = {
  brand: {
    name: 'Willian Pimenta',
    role: 'Desenvolvedor Full-Stack',
    location: 'Fortaleza-CE',
  },

  nav: {
    links: [
      { label: 'Sobre', href: '#sobre' },
      { label: 'Trajetória', href: '#trajetoria' },
      { label: 'Stack', href: '#stack' },
      { label: 'Projetos', href: '#projetos' },
      { label: 'Contato', href: '#contato' },
    ],
  },

  hero: {
    pill: '● Disponível para freelas & oportunidades',
    titlePre: 'Software com',
    titleHighlight: 'base sólida',
    titlePost: 'e olho no futuro.',
    subtitle:
      'Desenvolvedor Full-Stack pleno em Fortaleza-CE. Programo desde 2017 — aprendi os fundamentos antes da era da IA e hoje evoluo junto com ela.',
    ctaPrimary: { label: 'Ver projetos →', href: '#projetos' },
    ctaSecondary: { label: 'Falar comigo', href: '#contato' },
    timeline: [
      { year: '2017', label: 'Primeiras linhas de código' },
      { year: '2018', label: 'Início em Ciência da Computação' },
      { year: '2020', label: 'Domínio da stack' },
      { year: '2025', label: 'Formado em Ciência da Computação' },
      { year: 'Hoje', label: 'Evoluindo com IA' },
    ],
  },

  sobre: {
    number: '01',
    title: 'Sobre',
    image: '/perfil.jpg',
    imageAlt: 'Willian Pimenta — Desenvolvedor Full-Stack',
    imageCaption: '● Willian Pimenta · Dev & Freelancer',
    paragraphs: [
      'Sou desenvolvedor full-stack com pegada de front-end e design. Comecei a programar em 2017 e ingressei em Ciência da Computação em 2018, curso que concluí em 2025. Por volta de 2020 já dominava minhas linguagens e entregava projetos completos de ponta a ponta.',
      'Esse caminho me deu algo que considero raro hoje: fundamentos construídos no trabalho braçal, antes dos atalhos. Entendo o que acontece por baixo do código — por isso uso IA como acelerador, não como muleta.',
      'Atuo como freelancer em projetos web, já entreguei trabalhos para clientes nos EUA e na Suíça e também sou sócio de uma imobiliária internacional voltada ao público estrangeiro.',
    ],
    pills: [
      'Nível: Pleno',
      'Base: Fortaleza-CE',
      'Desde: 2017',
      'Inglês: Intermediário ↑',
      'Modelo: Presencial · Remoto',
    ],
  },

  trajetoria: {
    number: '02',
    title: 'Trajetória',
    items: [
      {
        period: '2020 — atual',
        company: 'Correios',
        role: 'Suporte Técnico de TI',
        description:
          'Comecei como carteiro e fui promovido para o suporte de equipamentos: manutenção de computadores, impressoras e redes. Minha primeira imersão profissional no mundo de TI.',
        image: null,
      },
      {
        period: '2022 — 2023',
        company: 'Freelance Internacional',
        role: 'EUA & Suíça',
        description:
          'Desenvolvi 6 plataformas web de iGaming para terceiros, com foco em pagamentos, processamento em tempo real e escalabilidade, além de projetos sob demanda para clientes nos Estados Unidos e na Suíça. Experiência sólida no atendimento a um público internacional e exigente.',
        image: null,
      },
      {
        period: '2024 — 2025',
        company: 'Astrum',
        role: 'Soluções Digitais & Automação',
        description:
          'Fundação da minha própria empresa, focada em soluções digitais e automação para negócios — unindo desenvolvimento, design e eficiência operacional.',
        image: null,
      },
      {
        period: '2025',
        company: 'Beach Real Estate',
        role: 'Sócio & Head de Sistemas',
        description:
          'Cofundei uma imobiliária internacional de padrão suíço (swiss-inspired quality) no Brasil, em sociedade com um parceiro suíço, voltada ao público estrangeiro. Sou responsável pela área de sistemas, coordenação e análise de dados. Apresentei o projeto em eventos na Suíça e em Dubai.',
        image: '/evento.jpg',
        imageAlt: 'Willian Pimenta apresentando o projeto em evento internacional',
        imageCaption: 'Apresentação do projeto em evento internacional — Suíça / Dubai',
      },
    ],
  },

  stack: {
    number: '03',
    title: 'Stack & Ferramentas',
    cards: [
      {
        icon: '⚛️',
        title: 'Front-end',
        main: ['React', 'TypeScript', 'JavaScript'],
        secondary: ['Next.js', 'HTML5', 'CSS3', 'Bootstrap'],
      },
      {
        icon: '🛠️',
        title: 'Back-end & Dados',
        main: ['Node.js', 'SQL'],
        secondary: ['Python', 'MySQL', 'APIs REST'],
      },
      {
        icon: '🎨',
        title: 'Design & Cloud',
        main: ['Figma'],
        secondary: ['AWS', 'Git & GitHub', 'Arduino / ESP32'],
      },
    ],
  },

  projetos: {
    number: '04',
    title: 'Projetos Selecionados',
    items: [
      {
        index: '01',
        title: 'KidsTransporte — Landing Page',
        tag: 'Online',
        description:
          'Landing page de captação para um serviço de transporte escolar, com foco em conversão, clareza e responsividade total entre desktop e mobile.',
        tech: ['React', 'CSS', 'UX/UI', 'Responsivo'],
        link: 'https://github.com/Willianpimenta',
      },
      {
        index: '02',
        title: 'Sistema de Pagamento & Gestão',
        tag: 'Case',
        description:
          'Desenvolvimento de um sistema de pagamentos e gerenciamento para uma empresa de transportes — controle de operações, cobranças e acompanhamento administrativo.',
        tech: ['React', 'Node.js', 'SQL', 'API REST'],
        link: 'https://github.com/Willianpimenta',
      },
      {
        index: '03',
        title: 'Previsão do Tempo',
        tag: null,
        description:
          'Aplicação que consome API de clima e exibe tempo e previsão por cidade, com interface limpa e responsiva.',
        tech: ['JavaScript', 'API', 'CSS'],
        link: 'https://github.com/Willianpimenta/siteprevisaotempo',
      },
      {
        index: '04',
        title: 'Gerador de Senhas',
        tag: null,
        description:
          'Ferramenta web para gerar senhas seguras e aleatórias, com controle de critérios de segurança.',
        tech: ['JavaScript', 'CSS', 'HTML'],
        link: 'https://github.com/Willianpimenta/Geradodesenha',
      },
    ],
    githubLink: 'https://github.com/Willianpimenta',
  },

  alemDoCodigo: {
    number: '05',
    title: 'Além do Código',
    items: [
      {
        icon: '📊',
        title: 'Análise de dados',
        description:
          'Leitura e estruturação de dados para apoiar decisões — de marketing a investimentos, transformando número em estratégia.',
      },
      {
        icon: '📈',
        title: 'Investimentos & contábil',
        description:
          'Noções sólidas de finanças e contabilidade aplicadas a negócios reais, conectando tecnologia e retorno.',
      },
      {
        icon: '₿',
        title: 'Cripto & blockchain',
        description:
          'Entusiasta de criptomoedas e tecnologia blockchain, acompanhando de perto o mercado e suas aplicações.',
      },
      {
        icon: '🚁',
        title: 'Piloto de drone',
        description:
          'Captação aérea para projetos audiovisuais e imobiliários — outro ângulo (literalmente) do que entrego.',
      },
    ],
  },

  contato: {
    number: '06',
    title: 'Vamos construir algo',
    titleHighlight: 'de verdade',
    titlePost: '?',
    subtitle:
      'Aberto a freelas premium, posições presenciais em Fortaleza e oportunidades remotas bem remuneradas. Se o projeto é sério, eu topo.',
    links: [
      { label: 'contato@willianpimenta.com', href: 'mailto:contato@willianpimenta.com', variant: 'primary' },
      { label: 'WhatsApp', href: 'https://wa.me/5585987191435', variant: 'ghost' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/willian-rodrigues-dev/', variant: 'ghost' },
      { label: 'GitHub', href: 'https://github.com/Willianpimenta', variant: 'ghost' },
    ],
  },

  footer: {
    copy: '© 2026 Willian Pimenta · Fortaleza-CE',
    links: [
      { label: 'GitHub', href: 'https://github.com/Willianpimenta' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/willian-rodrigues-dev/' },
      { label: 'Instagram', href: 'https://www.instagram.com/willianrodriguespi/' },
      { label: 'E-mail', href: 'mailto:contato@willianpimenta.com' },
    ],
  },
};
