window.PORTFOLIO_DATA = {
  projects: [
    {
      id: "P-01", name: "tgupsend", tech: "Python · PySide6", x: 166, y: 144,
      url: "https://github.com/arthuralvesdev/tgupsend",
      description: {
        en: "Automated Telegram media uploader with multi-folder monitoring and GPU video compression.",
        pt: "Envio automatizado de mídia para o Telegram, com monitoramento de pastas e compressão de vídeo via GPU."
      }
    },
    {
      id: "P-02", name: "lgcontrolapp", tech: "Dart · Flutter", x: 824, y: 131,
      url: "https://github.com/arthuralvesdev/lgcontrolapp",
      description: {
        en: "Mobile-first remote control application for LG webOS televisions.",
        pt: "Aplicativo de controle remoto com foco em dispositivos móveis para TVs LG com webOS."
      }
    },
    {
      id: "P-03", name: "lgmenubar", tech: "Swift", x: 752, y: 350,
      url: "https://github.com/arthuralvesdev/lgmenubar",
      description: {
        en: "Native menu bar remote for LG webOS TVs on Linux and macOS.",
        pt: "Controle remoto nativo na barra de menu para TVs LG com webOS no Linux e macOS."
      }
    },
    {
      id: "P-04", name: "investvision", tech: "React Native · Expo", x: 310, y: 388,
      url: "https://github.com/arthuralvesdev/investvision",
      description: {
        en: "Mobile app for tracking personal investments, with portfolio summaries, return calculations, charts, and local persistence.",
        pt: "Aplicativo mobile para acompanhar investimentos pessoais, com resumo da carteira, cálculos de rentabilidade, gráficos e persistência local."
      }
    },
    {
      id: "P-05", name: "DataInvestidores", tech: "Python · data analysis", x: 885, y: 259,
      url: "https://github.com/arthuralvesdev/DataInvestidores",
      description: {
        en: "Python analysis of Brazilian market and Treasury Direct investor data, producing financial dashboards and written summaries.",
        pt: "Análise em Python de dados do mercado brasileiro e de investidores do Tesouro Direto, com geração de painéis e resumos."
      }
    },
    {
      id: "P-06", name: "clone-tabnews", tech: "Next.js · React", x: 215, y: 283,
      url: "https://github.com/arthuralvesdev/clone-tabnews",
      description: {
        en: "A Next.js and React learning project based on the TabNews publishing platform.",
        pt: "Projeto de estudo com Next.js e React inspirado na plataforma de publicação TabNews."
      }
    },
    {
      id: "P-07", name: "7cantos-app", tech: "PHP · Laravel", x: 678, y: 432,
      url: "https://github.com/arthuralvesdev/7cantos-app",
      description: {
        en: "Laravel web application built with PHP, Blade templates, and a Vite-powered frontend.",
        pt: "Aplicação web Laravel desenvolvida com PHP, templates Blade e frontend integrado ao Vite."
      }
    },
    {
      id: "P-08", name: "ofertasmonitor", tech: "Python · Telegram", x: 435, y: 118,
      url: "https://github.com/arthuralvesdev/ofertasmonitor",
      description: {
        en: "Telegram bot that monitors deals, coupons, and price drops.",
        pt: "Bot do Telegram para monitorar ofertas, cupons e quedas de preço."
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
      docTitle: "Arthur Alves — Engineering field notes", brandAria: "Arthur Alves, home", navAria: "Primary navigation", languageAria: "Language", mapAria: "Interactive project map", skip: "Skip to content", headerKicker: "FIELD NOTES / 01", fieldLabel: "FIELD / 001", navProjects: "Projects", navExperience: "Experience", navSetup: "Setup", navContact: "Contact", openToWork: "BUILD · TEST · IMPROVE",
      heroEyebrow: "SOFTWARE ENGINEER / CEARÁ, BR", heroTitleA: "Build with", heroTitleB: "intent.", heroLede: "I build dependable backend systems and bring a quality engineer’s eye to every edge case.", exploreWork: "Explore selected work", heroAside: "A practical map of the systems I build, the tools I trust, and the way I approach engineering.", locationLabel: "CURRENT POSITION", locationValue: "Ceará, Brasil",
      mapTitle: "Topographic map of Arthur Alves’ engineering portfolio", mapDescription: "An interactive contour map with markers for the home location and selected projects.", mapHomeLabel: "HOME / CEARÁ", mapHome: "home", mapCaption: "PROJECT TERRAIN / CEARÁ, BRASIL", mapLive: "LIVE SURVEY", mapLayers: "MAP LAYERS", layerProjects: "Projects", layerLinks: "Links", layerContours: "Contours", layerGraticule: "Graticule", legendHome: "HOME", legendProject: "PROJECT", readoutLat: "LAT", readoutLon: "LON", readoutElev: "ELEV", readoutNear: "NEAR", mapHover: "MOVE YOUR CURSOR ACROSS THE SURVEY",
      layer01: "LAYER 01", layer02: "LAYER 02", layer03: "LAYER 03", layer04: "LAYER 04", principleLabel: "PRINCIPLE / 01", referenceLabel: "REF", trackBackendLabel: "BACKEND", trackQualityLabel: "QUALITY",
      projectsOverline: "SELECTED REPOSITORIES / 08 RECORDS", projectsTitle: "Projects", projectsIntro: "Small tools and full systems, built to solve a real problem.", colId: "ID", colName: "Name", colTech: "Primary tech", colDescription: "Description", colLink: "Open repository", projectsNote: "PROJECT MARKERS ARE LINKED TO REPOSITORIES", allRepos: "View all repositories", openProject: "Open repository",
      experienceOverline: "ENGINEERING PRACTICE / TWO TRACKS", experienceTitle: "Experience & skills", experienceIntro: "A backend engineering focus, strengthened by a quality-first foundation.", skillsMatrix: "SKILLS MATRIX", skillsIndex: "INDEX / 04 GROUPS", experienceNote: "Focus areas are listed without employer or date claims. Specific roles can be added when ready.",
      setupOverline: "TOOLS & OPERATING ENVIRONMENT", setupTitle: "Stack & setup", setupIntro: "A dependable workstation and a lab for learning beyond the application.", philosophy: "Build it to work. Test it to break. Improve it to last.", philosophyCaption: "QUALITY IS A DESIGN INPUT, NOT A FINAL CHECKBOX.",
      contactOverline: "OPEN CHANNELS / CEARÁ, BRASIL", contactTitle: "Contact", contactIntro: "For thoughtful conversations about backend, testing, or systems.", copyEmailAria: "Copy email address", footerLine: "BUILT WITH CURIOSITY / TESTED WITH INTENT", backTop: "BACK TO TOP", footerLocation: "CEARÁ, BRASIL · 03.7319°S 38.5267°W", footerEdition: "FIELD NOTES / EDITION 01"
    },
    pt: {
      docTitle: "Arthur Alves — Notas de engenharia", brandAria: "Arthur Alves, início", navAria: "Navegação principal", languageAria: "Idioma", mapAria: "Mapa interativo de projetos", skip: "Pular para o conteúdo", headerKicker: "NOTAS DE CAMPO / 01", fieldLabel: "CAMPO / 001", navProjects: "Projetos", navExperience: "Experiência", navSetup: "Setup", navContact: "Contato", openToWork: "CONSTRUIR · TESTAR · MELHORAR",
      heroEyebrow: "ENGENHARIA DE SOFTWARE / CEARÁ, BR", heroTitleA: "Construir com", heroTitleB: "intenção.", heroLede: "Construo sistemas backend confiáveis e levo o olhar da engenharia de qualidade a cada caso de borda.", exploreWork: "Conheça projetos selecionados", heroAside: "Um mapa prático dos sistemas que construo, das ferramentas em que confio e de como abordo engenharia.", locationLabel: "POSIÇÃO ATUAL", locationValue: "Ceará, Brasil",
      mapTitle: "Mapa topográfico do portfólio de engenharia de Arthur Alves", mapDescription: "Mapa interativo com curvas de nível e marcadores para a base e projetos selecionados.", mapHomeLabel: "BASE / CEARÁ", mapHome: "base", mapCaption: "TERRENO DE PROJETOS / CEARÁ, BRASIL", mapLive: "LEVANTAMENTO AO VIVO", mapLayers: "CAMADAS DO MAPA", layerProjects: "Projetos", layerLinks: "Conexões", layerContours: "Curvas de nível", layerGraticule: "Grade cartográfica", legendHome: "BASE", legendProject: "PROJETO", readoutLat: "LAT", readoutLon: "LON", readoutElev: "ALT", readoutNear: "PERTO", mapHover: "MOVA O CURSOR PELO MAPA",
      layer01: "CAMADA 01", layer02: "CAMADA 02", layer03: "CAMADA 03", layer04: "CAMADA 04", principleLabel: "PRINCÍPIO / 01", referenceLabel: "REF", trackBackendLabel: "BACKEND", trackQualityLabel: "QUALIDADE",
      projectsOverline: "REPOSITÓRIOS SELECIONADOS / 08 REGISTROS", projectsTitle: "Projetos", projectsIntro: "Ferramentas pequenas e sistemas completos, feitos para resolver problemas reais.", colId: "ID", colName: "Nome", colTech: "Tecnologia principal", colDescription: "Descrição", colLink: "Abrir repositório", projectsNote: "MARCADORES DO MAPA ABREM OS REPOSITÓRIOS", allRepos: "Ver todos os repositórios", openProject: "Abrir repositório",
      experienceOverline: "PRÁTICA DE ENGENHARIA / DUAS FRENTES", experienceTitle: "Experiência e habilidades", experienceIntro: "Foco em engenharia backend, reforçado por uma base voltada à qualidade.", skillsMatrix: "MATRIZ DE HABILIDADES", skillsIndex: "ÍNDICE / 04 GRUPOS", experienceNote: "As frentes de atuação aparecem sem atribuir empresas ou datas. Cargos específicos podem ser adicionados quando estiverem prontos.",
      setupOverline: "FERRAMENTAS E AMBIENTE OPERACIONAL", setupTitle: "Stack e setup", setupIntro: "Uma estação confiável e um laboratório para aprender além da aplicação.", philosophy: "Faça funcionar. Teste até quebrar. Melhore para durar.", philosophyCaption: "QUALIDADE É UM CRITÉRIO DE DESIGN, NÃO UMA ÚLTIMA CAIXA A MARCAR.",
      contactOverline: "CANAIS ABERTOS / CEARÁ, BRASIL", contactTitle: "Contato", contactIntro: "Para boas conversas sobre backend, testes ou sistemas.", copyEmailAria: "Copiar endereço de email", footerLine: "FEITO COM CURIOSIDADE / TESTADO COM INTENÇÃO", backTop: "VOLTAR AO TOPO", footerLocation: "CEARÁ, BRASIL · 03.7319°S 38.5267°W", footerEdition: "NOTAS DE CAMPO / EDIÇÃO 01"
    }
  }
};
