window.PORTFOLIO_DATA = {
  projects: [
    {
      name: "tgupsend", featured: true, category: "automation", language: "Python", tech: "Python · PySide6",
      url: "https://github.com/arthuralvesdev/tgupsend", stack: ["Python", "PySide6", "Telethon", "FFmpeg / GPU", "SQLite"],
      description: {
        en: "Automated Telegram media uploader with a PySide6 desktop interface, multi-folder monitoring, MTProto transfers, and GPU video compression.",
        pt: "Envio automatizado de mídia para o Telegram com interface desktop em PySide6, monitoramento de várias pastas, transferências MTProto e compressão de vídeo via GPU."
      }
    },
    {
      name: "investvision", category: "mobile", language: "TypeScript", tech: "React Native · Expo",
      url: "https://github.com/arthuralvesdev/investvision", stack: ["React Native", "Expo", "TypeScript", "AsyncStorage"],
      description: {
        en: "Mobile app for tracking personal investments, with portfolio summaries, return calculations, charts, and local persistence.",
        pt: "Aplicativo mobile para acompanhar investimentos pessoais, com resumo da carteira, cálculos de rentabilidade, gráficos e persistência local."
      }
    },
    {
      name: "lgcontrolapp", category: "mobile", language: "Dart", tech: "Dart · Flutter",
      url: "https://github.com/arthuralvesdev/lgcontrolapp", stack: ["Dart", "Flutter", "webOS"],
      description: {
        en: "Mobile-first Flutter remote control app for LG webOS Smart TVs.",
        pt: "Aplicativo Flutter de controle remoto, pensado para dispositivos móveis, para TVs LG com webOS."
      }
    },
    {
      name: "lgmenubar", category: "desktop", language: "Swift", tech: "Swift · JavaScript",
      url: "https://github.com/arthuralvesdev/lgmenubar", stack: ["Swift", "macOS", "Linux", "webOS"],
      description: {
        en: "System tray remote for LG webOS TVs, with native macOS controls and a Linux tray app.",
        pt: "Controle na bandeja do sistema para TVs LG com webOS, com controles nativos no macOS e aplicativo de bandeja no Linux."
      }
    },
    {
      name: "DataInvestidores", category: "data", language: "Python", tech: "Python · data analysis",
      url: "https://github.com/arthuralvesdev/DataInvestidores", stack: ["Python", "Market data", "Dashboards"],
      description: {
        en: "Python analysis of Brazilian market and Treasury Direct investor data, producing financial dashboards and written summaries.",
        pt: "Análise em Python de dados do mercado brasileiro e de investidores do Tesouro Direto, com geração de painéis e resumos."
      }
    },
    {
      name: "clone-tabnews", category: "web", language: "JavaScript", tech: "Next.js · React",
      url: "https://github.com/arthuralvesdev/clone-tabnews", stack: ["JavaScript", "Next.js", "React"],
      description: {
        en: "A Next.js and React learning project based on the TabNews publishing platform.",
        pt: "Projeto de estudo com Next.js e React inspirado na plataforma de publicação TabNews."
      }
    },
    {
      name: "7cantos-app", category: "web", language: "PHP", tech: "PHP · Laravel",
      url: "https://github.com/arthuralvesdev/7cantos-app", stack: ["PHP", "Laravel", "Blade", "Vite"],
      description: {
        en: "Laravel web application built with PHP, Blade templates, and a Vite-powered frontend.",
        pt: "Aplicação web Laravel desenvolvida com PHP, templates Blade e frontend integrado ao Vite."
      }
    },
    {
      name: "StudiesCSharp", category: "learning", language: "C#", tech: "C# · studies",
      url: "https://github.com/arthuralvesdev/StudiesCSharp", stack: ["C#", "Study repository"],
      description: {
        en: "A public repository dedicated to Arthur’s C# studies.",
        pt: "Repositório público dedicado aos estudos de C# de Arthur."
      }
    }
  ],
  projectCategories: [
    { key: "all", label: { en: "All work", pt: "Todos" } },
    { key: "automation", label: { en: "Automation", pt: "Automação" } },
    { key: "mobile", label: { en: "Mobile", pt: "Mobile" } },
    { key: "desktop", label: { en: "Desktop", pt: "Desktop" } },
    { key: "web", label: { en: "Web", pt: "Web" } },
    { key: "data", label: { en: "Data", pt: "Dados" } },
    { key: "learning", label: { en: "Learning", pt: "Estudos" } }
  ],
  experience: {
    tracks: [
      {
        key: "backend", accent: "violet", label: { en: "BACKEND ENGINEERING", pt: "ENGENHARIA BACKEND" },
        title: { en: ".NET backend developer", pt: "Desenvolvedor backend .NET" },
        body: {
          en: "Designing APIs and services with C# and ASP.NET Core. I care about clear contracts, sensible data access, and code that stays understandable as a system grows.",
          pt: "Desenvolvo APIs e serviços com C# e ASP.NET Core. Valorizo contratos claros, acesso a dados bem pensado e código que continua compreensível conforme o sistema cresce."
        },
        tags: ["C#", ".NET", "ASP.NET Core", "REST APIs", "SQL"]
      },
      {
        key: "quality", accent: "emerald", label: { en: "SOFTWARE QUALITY", pt: "QUALIDADE DE SOFTWARE" },
        title: { en: "Software quality engineer", pt: "Engenheiro de qualidade de software" },
        body: {
          en: "Exploring behavior at the API, UI, and performance layers. Testing is a design tool: it makes failures easier to see and systems safer to change.",
          pt: "Investigo o comportamento nas camadas de API, interface e desempenho. Testar é uma ferramenta de design: torna falhas mais visíveis e mudanças mais seguras."
        },
        tags: ["Playwright", "NUnit", "Appium", "Robot Framework", "Postman", "k6"]
      }
    ],
    // Add specific positions here when Arthur is ready to publish employer and date details.
    roles: []
  },
  capabilities: [
    { key: "backend", accent: "violet", title: { en: "Backend & APIs", pt: "Backend e APIs" }, items: ["C#", ".NET", "ASP.NET Core", "REST APIs", "Entity Framework Core", "Dapper", "SQL Server", "PostgreSQL"] },
    { key: "quality", accent: "emerald", title: { en: "Quality & testing", pt: "Qualidade e testes" }, items: ["Playwright", "NUnit", "Appium", "Robot Framework", "Postman", "k6", "API testing", "UI testing"] },
    { key: "systems", accent: "amber", title: { en: "Infrastructure & homelab", pt: "Infraestrutura e homelab" }, items: ["Docker", "Linux", "CachyOS", "Ansible", "PowerShell", "Tailscale", "Networking", "Self-hosting"] },
    { key: "languages", accent: "violet", title: { en: "Languages & tools", pt: "Linguagens e ferramentas" }, items: ["C#", "Python", "TypeScript", "Dart", "Swift", "Git", "GitHub", "Azure DevOps"] }
  ],
  setup: [
    {
      key: "workstation-linux", kind: "WORKSTATION / 01", accent: "violet", symbol: "$_",
      title: { en: "CachyOS workstation", pt: "Estação CachyOS" },
      summary: { en: "A Linux environment I can rebuild and tune instead of treating as a black box.", pt: "Um ambiente Linux que posso reconstruir e ajustar, em vez de tratá-lo como uma caixa-preta." },
      items: ["CachyOS", "Ansible", "Shell", "Git"]
    },
    {
      key: "workstation-windows", kind: "WORKSTATION / 02", accent: "emerald", symbol: ">_",
      title: { en: "Windows 11", pt: "Windows 11" },
      summary: { en: "Repeatable setup and maintenance through focused PowerShell automation.", pt: "Configuração e manutenção repetíveis com automações focadas em PowerShell." },
      items: ["Windows 11", "PowerShell", "Automation"]
    },
    {
      key: "homelab", kind: "HOMELAB / 03", accent: "amber", symbol: "⌂",
      title: { en: "Self-hosted systems", pt: "Sistemas próprios" },
      summary: { en: "Hands-on infrastructure to understand networking, deployment, and the services around an app.", pt: "Infraestrutura prática para entender redes, implantação e os serviços ao redor de uma aplicação." },
      items: ["Docker", "Tailscale", "Linux", "Self-hosting"]
    }
  ],
  telemetry: [
    {
      key: "api", short: "API", title: { en: "API / .NET", pt: "API / .NET" }, symbol: "01", color: "violet", latency: 42, pass: 99.8,
      principle: { en: "Keep contracts explicit. Make the useful path straightforward and the failure path visible.", pt: "Mantenha os contratos explícitos. Deixe o caminho útil simples e o caminho de falha visível." },
      check: { en: "Malformed payload rejected; response stays predictable.", pt: "Payload inválido rejeitado; resposta continua previsível." }
    },
    {
      key: "quality", short: "QA", title: { en: "Quality / Playwright & k6", pt: "Qualidade / Playwright e k6" }, symbol: "02", color: "emerald", latency: 118, pass: 98.6,
      principle: { en: "Test the behavior people depend on, then push the boundary until assumptions show.", pt: "Teste o comportamento de que as pessoas dependem e avance o limite até as suposições aparecerem." },
      check: { en: "Boundary case surfaced; regression path is now observable.", pt: "Caso de limite identificado; agora é possível observar a regressão." }
    },
    {
      key: "automation", short: "BOT", title: { en: "Automation / bots", pt: "Automação / bots" }, symbol: "03", color: "amber", latency: 76, pass: 99.2,
      principle: { en: "Automate the repeatable work and leave a useful trail when the unexpected happens.", pt: "Automatize o trabalho repetível e deixe um rastro útil quando algo inesperado acontecer." },
      check: { en: "Retry path exercised; duplicate action safely contained.", pt: "Caminho de nova tentativa exercitado; ação duplicada contida com segurança." }
    },
    {
      key: "homelab", short: "LAB", title: { en: "Homelab / Linux & Tailscale", pt: "Homelab / Linux e Tailscale" }, symbol: "04", color: "violet", latency: 31, pass: 99.9,
      principle: { en: "Know the environment around the app: networking, deployment, and the service that keeps it up.", pt: "Conheça o ambiente ao redor da aplicação: rede, implantação e o serviço que a mantém disponível." },
      check: { en: "Disconnected node detected; service recovers without losing state.", pt: "Nó desconectado detectado; serviço se recupera sem perder estado." }
    }
  ],
  contact: [
    { key: "github", label: { en: "GitHub", pt: "GitHub" }, value: "github.com/arthuralvesdev", href: "https://github.com/arthuralvesdev", detail: { en: "Code, experiments, and repositories", pt: "Código, experimentos e repositórios" }, symbol: "⌘" },
    { key: "linkedin", label: { en: "LinkedIn", pt: "LinkedIn" }, value: "linkedin.com/in/arthur-alves-435a05177", href: "https://linkedin.com/in/arthur-alves-435a05177", detail: { en: "Professional profile", pt: "Perfil profissional" }, symbol: "in" },
    { key: "email", label: { en: "Email", pt: "Email" }, value: "contatoarthuralves@gmail.com", href: "mailto:contatoarthuralves@gmail.com", detail: { en: "The most direct way to reach me", pt: "O jeito mais direto de falar comigo" }, symbol: "@" },
    { key: "telegram", label: { en: "Telegram", pt: "Telegram" }, value: "t.me/DevArthur", href: "https://t.me/DevArthur", detail: { en: "Message me on Telegram", pt: "Fale comigo pelo Telegram" }, symbol: "↗" }
  ],
  copyLabel: { en: "Copy email", pt: "Copiar email" },
  copiedLabel: { en: "Copied", pt: "Copiado" },
  translations: {
    en: {
      docTitle: "Arthur Alves — Build. Test. Improve.", brandAria: "Arthur Alves, home", brandRole: "BACKEND · QUALITY · SYSTEMS", navAria: "Primary navigation", languageAria: "Language", skip: "Skip to content", navProjects: "Projects", navExperience: "Experience & skills", navSetup: "Stack & setup", navContact: "Contact", openToWork: "OPEN TO GOOD WORK",
      heroEyebrow: "SOFTWARE ENGINEER / CEARÁ, BRAZIL", heroLineOne: "Build it to", heroWork: "work.", heroLineTwo: "Test it to", heroBreak: "break.", heroLineThree: "Improve it to last.", heroLede: "I build dependable .NET backends, look for the edge cases that shake them, and keep learning from the systems around them.", exploreWork: "Explore selected work", sayHello: "Start a conversation", signalBackend: "BACKEND", signalQuality: "QUALITY", signalSystems: "HOMELAB",
      telemetryEyebrow: "SYSTEMS / TELEMETRY", telemetryTitle: "A healthy delivery loop", telemetryIntro: "One system, four ways to make it more dependable. Select a stage to inspect the principle behind it.", pipelineAria: "Pipeline stages", simulated: "SIMULATED", stageReady: "READY", latencyLabel: "LATENCY · MODEL", passRateLabel: "PASS RATE · MODEL", stressTitle: "Edge-case stress check", stressPrompt: "Probe the current stage with a deliberately awkward input.", runCheck: "Run check", stressRunning: "Checking boundary conditions…", stressDone: "Check complete: {result}", telemetryFootnote: "Illustrative telemetry, not production monitoring",
      projectsOverline: "SELECTED WORK / PUBLIC REPOSITORIES", projectsTitle: "Projects", projectsIntro: "Public projects across automation, mobile, desktop, web, and data, with a few learning builds in the mix.", projectsShown: "{shown} of {total} projects shown", allRepos: "All repositories", filterArea: "AREA", filterStack: "STACK", filterAreaAria: "Filter projects by area", filterStackAria: "Filter projects by language", categoryAll: "All work", categoryAutomation: "Automation", categoryMobile: "Mobile", categoryDesktop: "Desktop", categoryWeb: "Web", categoryData: "Data", categoryLearning: "Learning", stackAll: "All stacks", featured: "FEATURED BUILD", openProject: "Open repository", filterEmpty: "No projects match both filters.",
      experienceOverline: "HOW I WORK / TWO CAREER TRACKS", experienceTitle: "Experience & skills", experienceIntro: "Backend development and software quality reinforce each other in the way I approach a system.", careerTracks: "Engineering focus", careerTracksNote: "CAREER TRACKS", capabilityMatrix: "Capability matrix", skillsIndex: "04 DOMAINS", experienceNote: "Career tracks describe my focus. I’ll add company and role details here as they’re ready.",
      setupOverline: "TOOLS / WORKSTATION / HOMELAB", setupTitle: "Stack & setup", setupIntro: "A tactile workspace for shipping software, automating the repeatable parts, and learning what runs underneath.", principleLabel: "WORKING PRINCIPLE", philosophy: "Build it to work. Test it to break. Improve it to last.",
      contactOverline: "OPEN CHANNELS / CEARÁ, BRAZIL", contactTitle: "Let’s build something dependable.", contactIntro: "Have a backend problem, a testing question, or a system that needs a closer look? I’m listening.", copyEmailAria: "Copy email address", footerLine: "BUILT WITH CURIOSITY · TESTED WITH INTENT", backTop: "BACK TO TOP", footerLocation: "CEARÁ, BRAZIL", footerEdition: "INDEPENDENT PORTFOLIO / 01"
    },
    pt: {
      docTitle: "Arthur Alves — Construir. Testar. Melhorar.", brandAria: "Arthur Alves, início", brandRole: "BACKEND · QUALIDADE · SISTEMAS", navAria: "Navegação principal", languageAria: "Idioma", skip: "Pular para o conteúdo", navProjects: "Projetos", navExperience: "Experiência e habilidades", navSetup: "Stack e setup", navContact: "Contato", openToWork: "ABERTO A BONS PROJETOS",
      heroEyebrow: "ENGENHARIA DE SOFTWARE / CEARÁ, BRASIL", heroLineOne: "Faça", heroWork: "funcionar.", heroLineTwo: "Teste até", heroBreak: "quebrar.", heroLineThree: "Melhore para durar.", heroLede: "Construo backends .NET confiáveis, procuro os casos de borda que os desafiam e sigo aprendendo com os sistemas ao redor.", exploreWork: "Conheça projetos", sayHello: "Vamos conversar", signalBackend: "BACKEND", signalQuality: "QUALIDADE", signalSystems: "HOMELAB",
      telemetryEyebrow: "SISTEMAS / TELEMETRIA", telemetryTitle: "Um ciclo de entrega saudável", telemetryIntro: "Um sistema, quatro formas de torná-lo mais confiável. Selecione uma etapa para conhecer o princípio por trás dela.", pipelineAria: "Etapas do pipeline", simulated: "SIMULADO", stageReady: "PRONTO", latencyLabel: "LATÊNCIA · MODELO", passRateLabel: "TAXA DE SUCESSO · MODELO", stressTitle: "Teste de casos de borda", stressPrompt: "Experimente a etapa atual com uma entrada deliberadamente incomum.", runCheck: "Testar", stressRunning: "Verificando os limites…", stressDone: "Teste concluído: {result}", telemetryFootnote: "Telemetria ilustrativa, sem monitoramento de produção",
      projectsOverline: "TRABALHOS SELECIONADOS / REPOSITÓRIOS PÚBLICOS", projectsTitle: "Projetos", projectsIntro: "Projetos públicos de automação, mobile, desktop, web e dados, com alguns trabalhos de estudo.", projectsShown: "{shown} de {total} projetos exibidos", allRepos: "Todos os repositórios", filterArea: "ÁREA", filterStack: "STACK", filterAreaAria: "Filtrar projetos por área", filterStackAria: "Filtrar projetos por linguagem", categoryAll: "Todos", categoryAutomation: "Automação", categoryMobile: "Mobile", categoryDesktop: "Desktop", categoryWeb: "Web", categoryData: "Dados", categoryLearning: "Estudos", stackAll: "Todas as stacks", featured: "PROJETO EM DESTAQUE", openProject: "Abrir repositório", filterEmpty: "Nenhum projeto corresponde aos filtros.",
      experienceOverline: "COMO TRABALHO / DUAS FRENTES", experienceTitle: "Experiência e habilidades", experienceIntro: "Desenvolvimento backend e qualidade de software se reforçam na forma como abordo um sistema.", careerTracks: "Foco de engenharia", careerTracksNote: "FRENTES DE ATUAÇÃO", capabilityMatrix: "Matriz de capacidades", skillsIndex: "04 DOMÍNIOS", experienceNote: "As frentes descrevem meu foco. Adicionarei empresas e cargos aqui quando esses detalhes estiverem prontos.",
      setupOverline: "FERRAMENTAS / ESTAÇÃO / HOMELAB", setupTitle: "Stack e setup", setupIntro: "Um espaço prático para entregar software, automatizar o que se repete e aprender o que existe por baixo.", principleLabel: "PRINCÍPIO DE TRABALHO", philosophy: "Faça funcionar. Teste até quebrar. Melhore para durar.",
      contactOverline: "CANAIS ABERTOS / CEARÁ, BRASIL", contactTitle: "Vamos construir algo confiável.", contactIntro: "Tem um problema de backend, uma dúvida sobre testes ou um sistema que merece uma análise mais de perto? Estou por aqui.", copyEmailAria: "Copiar endereço de email", footerLine: "FEITO COM CURIOSIDADE · TESTADO COM INTENÇÃO", backTop: "VOLTAR AO TOPO", footerLocation: "CEARÁ, BRASIL", footerEdition: "PORTFÓLIO INDEPENDENTE / 01"
    }
  }
};
