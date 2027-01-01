window.PORTFOLIO_DATA = {
  projectCategories: [
    { key: "all", label: { en: "All", pt: "Todos" } },
    { key: "product", label: { en: "Products", pt: "Produtos" } },
    { key: "automation", label: { en: "Automation", pt: "Automação" } },
    { key: "mobile", label: { en: "Mobile", pt: "Mobile" } },
    { key: "study", label: { en: "Study", pt: "Estudo" } }
  ],
  projects: [
    {
      id: "P-01",
      name: "FinRats",
      tech: "C# · .NET · ASP.NET Core",
      x: 315,
      y: 165,
      url: null,
      category: "product",
      featured: true,
      visibility: "private",
      status: { en: "Active product", pt: "Produto ativo" },
      description: {
        en: "Personal finance and goal-tracking platform built with .NET backend services, domain boundaries, and automated quality checks.",
        pt: "Plataforma de finanças pessoais e metas construída com serviços backend em .NET, limites claros de domínio e verificações automatizadas de qualidade."
      },
      highlights: {
        en: [
          "Modular ASP.NET Core API designed around clear financial domain boundaries and predictable contracts.",
          "Automated test coverage focused on edge cases, balance calculations, and regression safety.",
          "Private product repository — architectural decisions and quality strategy shared as a case study."
        ],
        pt: [
          "API modular em ASP.NET Core desenhada com limites claros de domínio financeiro e contratos previsíveis.",
          "Cobertura de testes automatizados focada em casos de borda, cálculos de saldo e prevenção de regressões.",
          "Repositório privado de produto — decisões arquiteturais e estratégia de qualidade apresentadas como estudo de caso."
        ]
      }
    },
    {
      id: "P-02",
      name: "tgupsend",
      tech: "Python · PySide6 · FFmpeg",
      x: 155,
      y: 145,
      url: "https://github.com/arthuralvesdev/tgupsend",
      category: "automation",
      featured: true,
      visibility: "public",
      status: { en: "Open source", pt: "Código aberto" },
      description: {
        en: "Automated Telegram media uploader with multi-folder monitoring and GPU-accelerated video compression.",
        pt: "Envio automatizado de mídia para o Telegram, com monitoramento de múltiplas pastas e compressão de vídeo acelerada por GPU."
      },
      highlights: {
        en: [
          "Watches multiple local directories and queues media automatically without blocking the desktop UI.",
          "Integrates FFmpeg with hardware-accelerated encoding profiles to respect Telegram size limits.",
          "Public repository with desktop interface built in PySide6 for reliable day-to-day automation."
        ],
        pt: [
          "Monitora múltiplas pastas locais e enfileira mídias automaticamente sem travar a interface desktop.",
          "Integra FFmpeg com perfis de codificação acelerados por GPU para respeitar os limites do Telegram.",
          "Repositório público com interface desktop em PySide6 voltada para automação confiável no dia a dia."
        ]
      }
    },
    {
      id: "P-03",
      name: "WinDuo",
      tech: "C# · .NET · Windows",
      x: 655,
      y: 148,
      url: null,
      category: "product",
      featured: true,
      visibility: "private",
      status: { en: "Private product", pt: "Produto privado" },
      description: {
        en: "Windows desktop utility engineered in C# and .NET to streamline dual-workspace workflows with a reliability-first design.",
        pt: "Utilitário desktop para Windows desenvolvido em C# e .NET para simplificar fluxos em dois ambientes com foco em confiabilidade."
      },
      highlights: {
        en: [
          "Native Windows integration built in C#/.NET prioritizing low overhead and predictable system behavior.",
          "Structured around defensive error handling and repeatable test scenarios for OS-level edge cases.",
          "Private product — source code is not published; field notes summarize scope and engineering choices."
        ],
        pt: [
          "Integração nativa com Windows em C#/.NET priorizando baixo consumo e comportamento previsível do sistema.",
          "Estruturado com tratamento defensivo de falhas e cenários repetíveis de teste para casos de borda do sistema operacional.",
          "Produto privado — o código-fonte não é público; o dossiê resume escopo e decisões de engenharia."
        ]
      }
    },
    {
      id: "P-04",
      name: "ofertasmonitor",
      tech: "Python · Telegram",
      x: 455,
      y: 118,
      url: "https://github.com/arthuralvesdev/ofertasmonitor",
      category: "automation",
      featured: false,
      visibility: "public",
      status: { en: "Open source", pt: "Código aberto" },
      description: {
        en: "Telegram bot that monitors deals, coupons, and price drops.",
        pt: "Bot do Telegram para monitorar ofertas, cupons e quedas de preço."
      },
      highlights: {
        en: [
          "Tracks price changes and coupon rules to send filtered alerts directly to Telegram.",
          "Built for continuous background polling with clear separation between scrapers and notification logic."
        ],
        pt: [
          "Acompanha variações de preço e regras de cupons para enviar alertas filtrados diretamente no Telegram.",
          "Construído para execução contínua em segundo plano com separação clara entre coleta e notificação."
        ]
      }
    },
    {
      id: "P-05",
      name: "lgcontrolapp",
      tech: "Dart · Flutter",
      x: 775,
      y: 195,
      url: "https://github.com/arthuralvesdev/lgcontrolapp",
      category: "mobile",
      featured: false,
      visibility: "public",
      status: { en: "Open source", pt: "Código aberto" },
      description: {
        en: "Mobile-first remote control application for LG webOS televisions.",
        pt: "Aplicativo de controle remoto com foco em dispositivos móveis para TVs LG com webOS."
      },
      highlights: {
        en: [
          "Communicates with LG webOS TVs over the local network via WebSocket commands.",
          "Mobile-first Flutter layout focused on quick one-handed navigation and low-latency actions."
        ],
        pt: [
          "Comunica-se com TVs LG webOS na rede local por meio de comandos WebSocket.",
          "Layout Flutter mobile-first pensado para navegação rápida com uma mão e resposta imediata."
        ]
      }
    },
    {
      id: "P-06",
      name: "lgmenubar",
      tech: "Swift",
      x: 752,
      y: 350,
      url: "https://github.com/arthuralvesdev/lgmenubar",
      category: "automation",
      featured: false,
      visibility: "public",
      status: { en: "Open source", pt: "Código aberto" },
      description: {
        en: "Native menu bar remote for LG webOS TVs on Linux and macOS.",
        pt: "Controle remoto nativo na barra de menu para TVs LG com webOS no Linux e macOS."
      },
      highlights: {
        en: [
          "Lightweight menu bar utility for controlling volume, power, and inputs without leaving the keyboard.",
          "Complements lgcontrolapp by bringing local network TV control straight to the desktop bar."
        ],
        pt: [
          "Utilitário leve na barra de menu para controlar volume, energia e entradas sem sair do teclado.",
          "Complementa o lgcontrolapp levando o controle via rede local direto para a barra do sistema."
        ]
      }
    },
    {
      id: "P-07",
      name: "investvision",
      tech: "React Native · Expo",
      x: 310,
      y: 388,
      url: "https://github.com/arthuralvesdev/investvision",
      category: "mobile",
      featured: false,
      visibility: "public",
      status: { en: "Open source", pt: "Código aberto" },
      description: {
        en: "Mobile app for tracking personal investments, with portfolio summaries, return calculations, charts, and local persistence.",
        pt: "Aplicativo mobile para acompanhar investimentos pessoais, com resumo da carteira, cálculos de rentabilidade, gráficos e persistência local."
      },
      highlights: {
        en: [
          "Consolidates asset positions, return metrics, and visual breakdowns on-device.",
          "Uses local persistence so portfolio data remains available offline."
        ],
        pt: [
          "Consolida posições de ativos, métricas de rentabilidade e gráficos diretamente no dispositivo.",
          "Usa persistência local para manter os dados da carteira disponíveis mesmo offline."
        ]
      }
    },
    {
      id: "P-08",
      name: "DataInvestidores",
      tech: "Python · Data Analysis",
      x: 875,
      y: 295,
      url: "https://github.com/arthuralvesdev/DataInvestidores",
      category: "study",
      featured: false,
      visibility: "public",
      status: { en: "Study project", pt: "Projeto de estudo" },
      description: {
        en: "Python analysis of Brazilian market and Treasury Direct investor data, producing financial dashboards and written summaries.",
        pt: "Análise em Python de dados do mercado brasileiro e de investidores do Tesouro Direto, com geração de painéis e resumos."
      },
      highlights: {
        en: [
          "Explores public Brazilian Treasury Direct datasets with reproducible Python notebooks and scripts.",
          "Generates visual summaries highlighting investor profile distribution and historical trends."
        ],
        pt: [
          "Explora bases públicas do Tesouro Direto com scripts e notebooks reproduzíveis em Python.",
          "Gera resumos visuais destacando distribuição de perfis de investidores e tendências históricas."
        ]
      }
    },
    {
      id: "P-09",
      name: "clone-tabnews",
      tech: "Next.js · React",
      x: 205,
      y: 290,
      url: "https://github.com/arthuralvesdev/clone-tabnews",
      category: "study",
      featured: false,
      visibility: "public",
      status: { en: "Study project", pt: "Projeto de estudo" },
      description: {
        en: "A Next.js and React learning project based on the TabNews publishing platform.",
        pt: "Projeto de estudo com Next.js e React inspirado na plataforma de publicação TabNews."
      },
      highlights: {
        en: [
          "Built end-to-end with incremental commits, migrations, and automated integration tests.",
          "Focused on software engineering fundamentals: architecture, environments, and testing discipline."
        ],
        pt: [
          "Construído de ponta a ponta com commits incrementais, migrações e testes de integração automatizados.",
          "Focado em fundamentos de engenharia de software: arquitetura, ambientes e disciplina de testes."
        ]
      }
    },
    {
      id: "P-10",
      name: "7cantos-app",
      tech: "PHP · Laravel",
      x: 655,
      y: 425,
      url: "https://github.com/arthuralvesdev/7cantos-app",
      category: "study",
      featured: false,
      visibility: "public",
      status: { en: "Study project", pt: "Projeto de estudo" },
      description: {
        en: "Laravel web application built with PHP, Blade templates, and a Vite-powered frontend.",
        pt: "Aplicação web Laravel desenvolvida com PHP, templates Blade e frontend integrado ao Vite."
      },
      highlights: {
        en: [
          "Server-rendered Laravel application structured around MVC conventions and Blade views.",
          "Uses Vite asset bundling for a clean separation between backend routes and frontend styling."
        ],
        pt: [
          "Aplicação Laravel renderizada no servidor seguindo convenções MVC e views Blade.",
          "Utiliza empacotamento com Vite para manter separação limpa entre rotas backend e estilos."
        ]
      }
    }
  ],
  tracks: [
    {
      number: "01", key: "backend", accent: "orange",
      title: { en: ".NET backend development", pt: "Desenvolvimento backend .NET" },
      body: {
        en: "Building APIs and backend services with C# and ASP.NET Core, with attention to data, clear boundaries, and maintainable design.",
        pt: "Construção de APIs e serviços backend com C# e ASP.NET Core, com atenção a dados, limites claros e design sustentável."
      },
      tags: ["C#", "ASP.NET Core", "REST APIs", "EF Core", "SQL"]
    },
    {
      number: "02", key: "quality", accent: "green",
      title: { en: "Software quality engineering", pt: "Engenharia de qualidade de software" },
      body: {
        en: "A quality engineering background shapes how I investigate failures, make software testable, and check behavior across UI, API, and performance.",
        pt: "A experiência em qualidade influencia como investigo falhas, preparo o software para testes e verifico comportamento em interface, API e desempenho."
      },
      tags: ["Playwright", "NUnit", "Appium", "Robot Framework", "Postman", "k6"]
    }
  ],
  experience: [
    {
      index: "01",
      period: { en: "Current Focus", pt: "Atuação Atual" },
      role: { en: ".NET Backend & Systems Engineer", pt: "Engenheiro Backend .NET e Sistemas" },
      scope: { en: "APIs, Architecture & Reliability", pt: "APIs, Arquitetura e Confiabilidade" },
      summary: {
        en: "Designing and building backend services with C#, ASP.NET Core, Entity Framework Core, and relational databases, applying quality engineering discipline from specification to production.",
        pt: "Projetando e construindo serviços backend com C#, ASP.NET Core, Entity Framework Core e bancos relacionais, aplicando disciplina de qualidade desde a especificação até produção."
      },
      highlights: {
        en: [
          "Structure REST APIs with explicit domain boundaries, predictable contracts, and clean persistence layers (EF Core, Dapper, SQL Server, PostgreSQL).",
          "Build automated integration and regression test suites alongside feature delivery to prevent edge-case failures.",
          "Develop practical automation tools and desktop/mobile utilities in C#, Python, and Dart."
        ],
        pt: [
          "Estruturação de APIs REST com limites claros de domínio, contratos previsíveis e camada de persistência limpa (EF Core, Dapper, SQL Server, PostgreSQL).",
          "Construção de suítes de testes automatizados de integração e regressão junto às entregas para evitar falhas em casos de borda.",
          "Desenvolvimento de ferramentas de automação e utilitários desktop/mobile em C#, Python e Dart."
        ]
      }
    },
    {
      index: "02",
      period: { en: "Quality Foundation", pt: "Base em Qualidade" },
      role: { en: "Software Quality Engineer (QA / SDET)", pt: "Engenheiro de Qualidade de Software (QA / SDET)" },
      scope: { en: "Test Automation, API & Performance", pt: "Automação de Testes, API e Performance" },
      summary: {
        en: "Hands-on experience across web, mobile, API, and load testing — turning exploratory failure analysis into repeatable automated checks.",
        pt: "Experiência prática em testes web, mobile, de API e de carga — transformando análise exploratória de falhas em verificações automatizadas repetíveis."
      },
      highlights: {
        en: [
          "Automated end-to-end, UI, and mobile flows with Playwright, NUnit, Appium, and Robot Framework.",
          "Validated REST API contracts and edge cases using Postman and executed performance/load tests with k6.",
          "Partnered with engineering teams in GitHub and Azure DevOps workflows to improve testability and release confidence."
        ],
        pt: [
          "Automação de fluxos ponta a ponta, UI e mobile com Playwright, NUnit, Appium e Robot Framework.",
          "Validação de contratos e casos de borda de APIs REST com Postman e testes de carga/desempenho com k6.",
          "Atuação junto aos times de engenharia em fluxos com GitHub e Azure DevOps para elevar testabilidade e confiança nas entregas."
        ]
      }
    },
    {
      index: "03",
      period: { en: "Ongoing Lab", pt: "Laboratório Contínuo" },
      role: { en: "Infrastructure & Reproducible Environments", pt: "Infraestrutura e Ambientes Reproduzíveis" },
      scope: { en: "Linux, Docker & Self-Hosting", pt: "Linux, Docker e Self-Hosting" },
      summary: {
        en: "Operating a personal Linux homelab and automated workstation provisioning to understand networking, containers, and deployment behavior beyond application code.",
        pt: "Operação de homelab em Linux e provisionamento automatizado de estações de trabalho para dominar redes, containers e comportamento em produção além do código."
      },
      highlights: {
        en: [
          "Provision reproducible Linux (CachyOS) and Windows setups using Ansible and PowerShell scripts.",
          "Run containerized self-hosted services with Docker and private mesh networking via Tailscale."
        ],
        pt: [
          "Provisionamento de ambientes reproduzíveis em Linux (CachyOS) e Windows usando Ansible e scripts PowerShell.",
          "Execução de serviços self-hosted em containers com Docker e rede privada via Tailscale."
        ]
      }
    }
  ],
  skills: [
    { key: "backend", accent: "orange", title: { en: "Backend & APIs", pt: "Backend e APIs" }, items: ["C#", ".NET", "ASP.NET Core", "REST APIs", "Entity Framework Core", "Dapper", "SQL Server", "PostgreSQL"] },
    { key: "quality", accent: "green", title: { en: "Quality & testing", pt: "Qualidade e testes" }, items: ["Playwright", "NUnit", "Appium", "Robot Framework", "Postman", "k6", "API testing", "UI testing"] },
    { key: "infra", accent: "blue", title: { en: "Infrastructure & homelab", pt: "Infraestrutura e homelab" }, items: ["Docker", "Linux", "CachyOS", "Ansible", "PowerShell", "Tailscale", "Networking", "Self-hosting"] },
    { key: "tools", accent: "violet", title: { en: "Languages & tools", pt: "Linguagens e ferramentas" }, items: ["C#", "Python", "TypeScript", "Dart", "Swift", "Git", "GitHub", "Azure DevOps"] }
  ],
  setup: [
    {
      id: "A", key: "daily", icon: "01",
      title: { en: "Daily stack", pt: "Stack do dia a dia" },
      summary: { en: "The tools I reach for when building and checking software.", pt: "As ferramentas que uso para construir e verificar software." },
      items: ["C# / .NET", "ASP.NET Core", "REST APIs", "EF Core", "Playwright", "NUnit", "Postman"]
    },
    {
      id: "B", key: "workstation", icon: "02",
      title: { en: "Workstations", pt: "Estações de trabalho" },
      summary: { en: "Reproducible setups across Linux and Windows.", pt: "Ambientes reproduzíveis em Linux e Windows." },
      items: ["CachyOS", "Ansible", "Windows 11", "PowerShell", "Git"]
    },
    {
      id: "C", key: "lab", icon: "03",
      title: { en: "Homelab", pt: "Homelab" },
      summary: { en: "A place to learn what happens around the application.", pt: "Um espaço para aprender o que acontece ao redor da aplicação." },
      items: ["Docker", "Tailscale", "Networking", "Self-hosting", "Linux"]
    }
  ],
  contact: [
    { key: "github", index: "01", label: { en: "GitHub", pt: "GitHub" }, value: "github.com/arthuralvesdev", href: "https://github.com/arthuralvesdev", detail: { en: "Code & repositories", pt: "Código e repositórios" } },
    { key: "linkedin", index: "02", label: { en: "LinkedIn", pt: "LinkedIn" }, value: "linkedin.com/in/arthur-alves-435a05177", href: "https://linkedin.com/in/arthur-alves-435a05177", detail: { en: "Professional profile", pt: "Perfil profissional" } },
    { key: "email", index: "03", label: { en: "Email", pt: "Email" }, value: "contatoarthuralves@gmail.com", href: "mailto:contatoarthuralves@gmail.com", detail: { en: "The most direct way to reach me", pt: "O jeito mais direto de falar comigo" } },
    { key: "telegram", index: "04", label: { en: "Telegram", pt: "Telegram" }, value: "t.me/DevArthur", href: "https://t.me/DevArthur", detail: { en: "Message me on Telegram", pt: "Fale comigo pelo Telegram" } }
  ],
  copyLabel: { en: "COPY", pt: "COPIAR" },
  copiedLabel: { en: "COPIED", pt: "COPIADO" },
  translations: {
    en: {
      docTitle: "Arthur Alves — Engineering field notes", metaDescription: "Arthur Alves — .NET backend developer and quality-minded software engineer in Ceará, Brazil.", brandAria: "Arthur Alves, home", navAria: "Primary navigation", menuOpenAria: "Open navigation menu", menuCloseAria: "Close navigation menu", languageAria: "Language", mapAria: "Interactive project map", skip: "Skip to content", headerKicker: "FIELD NOTES / 01", fieldLabel: "FIELD / 001", navProjects: "Projects", navExperience: "Experience", navSetup: "Setup", navContact: "Contact", openToWork: "BUILD · TEST · IMPROVE",
      heroEyebrow: "SOFTWARE ENGINEER / CEARÁ, BR", heroTitleA: "Build with", heroTitleB: "intent.", heroLede: "I build dependable backend systems and bring a quality engineer’s eye to every edge case.", exploreWork: "Explore selected work", heroAside: "A practical map of the systems I build, the tools I trust, and the way I approach engineering.", locationLabel: "CURRENT POSITION", locationValue: "Ceará, Brasil",
      mapTitle: "Topographic map of Arthur Alves’ engineering portfolio", mapDescription: "An interactive contour map with markers for the home location and selected projects.", mapHomeLabel: "HOME / CEARÁ", mapHome: "home", mapCaption: "PROJECT TERRAIN / CEARÁ, BRASIL", mapLive: "LIVE SURVEY", mapLayers: "MAP LAYERS", layerProjects: "Projects", layerLinks: "Links", layerContours: "Contours", layerGraticule: "Graticule", legendHome: "HOME", legendProject: "PROJECT", readoutLat: "LAT", readoutLon: "LON", readoutElev: "ELEV", readoutNear: "NEAR", mapHover: "MOVE YOUR CURSOR ACROSS THE SURVEY", mapPanHint: "SWIPE HORIZONTALLY TO EXPLORE ALL PINS",
      layer01: "LAYER 01", layer02: "LAYER 02", layer03: "LAYER 03", layer04: "LAYER 04", principleLabel: "PRINCIPLE / 01", referenceLabel: "REF", trackBackendLabel: "BACKEND", trackQualityLabel: "QUALITY",
      projectsOverlinePrefix: "SELECTED PROJECTS", projectsOverlineOf: "OF", projectsOverlineUnit: "RECORDS", projectsFilterAria: "Filter projects by category", projectsEmpty: "No projects match this filter yet.", dossierLocateRow: "Jump to table row", projectsTitle: "Projects", projectsIntro: "Products, automation tools, and study projects, built to solve real problems.", featuredLabel: "FEATURED CASE STUDIES", featuredSub: "PRODUCTS & AUTOMATION", colId: "ID", colName: "Name", colTech: "Primary tech", colDescription: "Description", colLink: "Open project", projectsNote: "CLICK ANY MAP PIN TO OPEN ITS FIELD DOSSIER BEFORE LEAVING THE SITE", allRepos: "View all repositories", openProject: "Open repository", openDossier: "Open Field Dossier", dossierKicker: "FIELD DOSSIER", dossierCloseAria: "Close field dossier", dossierHighlights: "KEY HIGHLIGHTS", dossierOpenRepo: "Open repository on GitHub", dossierDiscuss: "Discuss architecture", dossierPrivateNote: "Source code is private. This dossier highlights architecture, scope, and quality practices without exposing proprietary code.", visibilityPublic: "PUBLIC", visibilityPrivate: "PRIVATE", catProduct: "Product", catAutomation: "Automation", catMobile: "Mobile", catStudy: "Study",
      experienceOverline: "ENGINEERING PRACTICE / TRAJECTORY & TRACKS", experienceTitle: "Experience & skills", experienceIntro: "A backend engineering focus, strengthened by a quality-first foundation.", timelineLabel: "EXPERIENCE TIMELINE", timelineSub: "03 STAGES", skillsMatrix: "SKILLS MATRIX", skillsIndex: "INDEX / 04 GROUPS", cvLabel: "CURRICULUM VITAE / EN", cvHint: "Printable, ATS-friendly resume synced with the active language.", cvAction: "View / Download CV (EN)",
      setupOverline: "TOOLS & OPERATING ENVIRONMENT", setupTitle: "Stack & setup", setupIntro: "A dependable workstation and a lab for learning beyond the application.", philosophy: "Build it to work. Test it to break. Improve it to last.", philosophyCaption: "QUALITY IS A DESIGN INPUT, NOT A FINAL CHECKBOX.",
      contactOverline: "OPEN CHANNELS / CEARÁ, BRASIL", contactTitle: "Contact", contactIntro: "For thoughtful conversations about backend, testing, or systems.", copyEmailAria: "Copy email address", emailCopiedStatus: "Email address copied to clipboard.", footerLine: "BUILT WITH CURIOSITY / TESTED WITH INTENT", backTop: "BACK TO TOP", footerLocation: "CEARÁ, BRASIL · 03.7319°S 38.5267°W", footerEdition: "FIELD NOTES / EDITION 01"
    },
    pt: {
      docTitle: "Arthur Alves — Notas de engenharia", metaDescription: "Arthur Alves — Desenvolvedor backend .NET e engenheiro de qualidade de software no Ceará, Brasil.", brandAria: "Arthur Alves, início", navAria: "Navegação principal", menuOpenAria: "Abrir menu de navegação", menuCloseAria: "Fechar menu de navegação", languageAria: "Idioma", mapAria: "Mapa interativo de projetos", skip: "Pular para o conteúdo", headerKicker: "NOTAS DE CAMPO / 01", fieldLabel: "CAMPO / 001", navProjects: "Projetos", navExperience: "Experiência", navSetup: "Setup", navContact: "Contato", openToWork: "CONSTRUIR · TESTAR · MELHORAR",
      heroEyebrow: "ENGENHARIA DE SOFTWARE / CEARÁ, BR", heroTitleA: "Construir com", heroTitleB: "intenção.", heroLede: "Construo sistemas backend confiáveis e levo o olhar da engenharia de qualidade a cada caso de borda.", exploreWork: "Conheça projetos selecionados", heroAside: "Um mapa prático dos sistemas que construo, das ferramentas em que confio e de como abordo engenharia.", locationLabel: "POSIÇÃO ATUAL", locationValue: "Ceará, Brasil",
      mapTitle: "Mapa topográfico do portfólio de engenharia de Arthur Alves", mapDescription: "Mapa interativo com curvas de nível e marcadores para a base e projetos selecionados.", mapHomeLabel: "BASE / CEARÁ", mapHome: "base", mapCaption: "TERRENO DE PROJETOS / CEARÁ, BRASIL", mapLive: "LEVANTAMENTO AO VIVO", mapLayers: "CAMADAS DO MAPA", layerProjects: "Projetos", layerLinks: "Conexões", layerContours: "Curvas de nível", layerGraticule: "Grade cartográfica", legendHome: "BASE", legendProject: "PROJETO", readoutLat: "LAT", readoutLon: "LON", readoutElev: "ALT", readoutNear: "PERTO", mapHover: "MOVA O CURSOR PELO MAPA", mapPanHint: "DESLIZE PARA EXPLORAR TODOS OS MARCADORES",
      layer01: "CAMADA 01", layer02: "CAMADA 02", layer03: "CAMADA 03", layer04: "CAMADA 04", principleLabel: "PRINCÍPIO / 01", referenceLabel: "REF", trackBackendLabel: "BACKEND", trackQualityLabel: "QUALIDADE",
      projectsOverlinePrefix: "PROJETOS SELECIONADOS", projectsOverlineOf: "DE", projectsOverlineUnit: "REGISTROS", projectsFilterAria: "Filtrar projetos por categoria", projectsEmpty: "Nenhum projeto encontrado neste filtro.", dossierLocateRow: "Ver na tabela", projectsTitle: "Projetos", projectsIntro: "Produtos, ferramentas de automação e projetos de estudo feitos para resolver problemas reais.", featuredLabel: "ESTUDOS DE CASO EM DESTAQUE", featuredSub: "PRODUTOS E AUTOMAÇÃO", colId: "ID", colName: "Nome", colTech: "Tecnologia principal", colDescription: "Descrição", colLink: "Abrir projeto", projectsNote: "CLIQUE EM QUALQUER MARCADOR DO MAPA PARA ABRIR O DOSSIÊ DE CAMPO ANTES DE SAIR DO SITE", allRepos: "Ver todos os repositórios", openProject: "Abrir repositório", openDossier: "Abrir Dossiê de Campo", dossierKicker: "DOSSIÊ DE CAMPO", dossierCloseAria: "Fechar dossiê de campo", dossierHighlights: "DESTAQUES TÉCNICOS", dossierOpenRepo: "Abrir repositório no GitHub", dossierDiscuss: "Conversar sobre a arquitetura", dossierPrivateNote: "O código-fonte é privado. Este dossiê resume arquitetura, escopo e práticas de qualidade sem expor código proprietário.", visibilityPublic: "PÚBLICO", visibilityPrivate: "PRIVADO", catProduct: "Produto", catAutomation: "Automação", catMobile: "Mobile", catStudy: "Estudo",
      experienceOverline: "PRÁTICA DE ENGENHARIA / TRAJETÓRIA E FRENTES", experienceTitle: "Experiência e habilidades", experienceIntro: "Foco em engenharia backend, reforçado por uma base voltada à qualidade.", timelineLabel: "LINHA DO TEMPO PROFISSIONAL", timelineSub: "03 ETAPAS", skillsMatrix: "MATRIZ DE HABILIDADES", skillsIndex: "ÍNDICE / 04 GRUPOS", cvLabel: "CURRÍCULO / PT-BR", cvHint: "Versão pronta para impressão e PDF, sincronizada com o idioma ativo.", cvAction: "Ver / Baixar CV (PT)",
      setupOverline: "FERRAMENTAS E AMBIENTE OPERACIONAL", setupTitle: "Stack e setup", setupIntro: "Uma estação confiável e um laboratório para aprender além da aplicação.", philosophy: "Faça funcionar. Teste até quebrar. Melhore para durar.", philosophyCaption: "QUALIDADE É UM CRITÉRIO DE DESIGN, NÃO UMA ÚLTIMA CAIXA A MARCAR.",
      contactOverline: "CANAIS ABERTOS / CEARÁ, BRASIL", contactTitle: "Contato", contactIntro: "Para boas conversas sobre backend, testes ou sistemas.", copyEmailAria: "Copiar endereço de email", emailCopiedStatus: "Endereço de email copiado para a área de transferência.", footerLine: "FEITO COM CURIOSIDADE / TESTADO COM INTENÇÃO", backTop: "VOLTAR AO TOPO", footerLocation: "CEARÁ, BRASIL · 03.7319°S 38.5267°W", footerEdition: "NOTAS DE CAMPO / EDIÇÃO 01"
    }
  }
};
