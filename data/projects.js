window.RM_PROJECTS = [
  {
    id: "ingressos-fojb",
    index: "01",
    featured: true,
    name: "Ingressos FOJB",
    client: "Fundação Ormeu Junqueira Botelho",
    category: "Plataforma Cultural & Portaria",
    period: "2025 até hoje",
    role: "Arquitetura, backend, frontend e infraestrutura",
    tagline: "Ingressos gratuitos, lotação controlada e check-in por QR nos museus da Fundação.",
    problem:
      "Os espaços culturais da Fundação precisavam distribuir ingressos gratuitos por horário, sem estourar a lotação, e validar quem entra na portaria. Cada tipo de visita tem regra própria: espontânea, mediada, escolar com aprovação, trilha com termo e dependentes.",
    longDescription:
      "Plataforma completa construída do banco de dados à interface. Roda a agenda pública, a retirada de ingressos, a portaria com leitor de QR, um modo totem para quem chega sem celular e o painel de público da equipe — com servidor, deploy e correções em produção sob responsabilidade direta.",
    highlights: [
      "Check-in por QR com trava de linha no banco: o mesmo ingresso não entra duas vezes.",
      "Modo totem com teclado virtual para a recepção dos museus.",
      "41 permissões configuráveis pelo painel administrativo, sem necessidade de deploy.",
      "Registro de aceite de termo com IP, data e versão do documento.",
      "Migração que unificou 1.049 contas duplicadas por CPF, ensaiada em cópia do banco antes de produção.",
      "Deploy pelo GitHub Actions condicionado à aprovação dos testes PHPUnit (back) e Playwright (E2E)."
    ],
    backstage: {
      title: "A abertura do Museu-Parque Usina Maurício",
      text: "Em abril de 2026 o Museu-Parque Usina Maurício abriu as portas usando a plataforma. O público foi de 272 pessoas no primeiro mês para 2.527 em julho. Quando o limite diário do Gmail estourou durante um evento e cancelava o ingresso inteiro, o envio de e-mail saiu de dentro da transação do banco: hoje o ingresso é garantido mesmo se o e-mail falhar."
    },
    impact: [
      { value: "23.639", label: "pessoas com ingresso" },
      { value: "18.500", label: "check-ins na portaria" },
      { value: "7,6 mil", label: "usuários ativos" },
      { value: "~400", label: "testes automatizados" }
    ],
    stack: ["Laravel 12", "React 19", "MySQL", "Tailwind", "PWA", "GitHub Actions", "Playwright"],
    thumbnail: "assets/media/shots/fojb-home.jpg",
    screenshots: [
      { src: "assets/media/shots/fojb-home.jpg", caption: "Portal público de programação e retirada de ingressos (desktop)" },
      { src: "assets/media/shots/fojb-home-mobile.jpg", caption: "Experiência mobile para visitantes em fluxo de retirada" }
    ],
    liveUrl: "https://ingressosfojb.com.br"
  },
  {
    id: "roteirizador",
    index: "02",
    featured: true,
    name: "Roteirizador",
    client: "Sal Express",
    category: "Logística & Otimização de Rotas",
    period: "2025 até hoje",
    role: "Criação do zero e operação contínua",
    tagline: "Monta as rotas do dia da transportadora, veículo por veículo, antes do caminhão sair.",
    problem:
      "Todo dia a equipe decidia manualmente quais cargas saíam, em qual rota e em qual veículo — cruzando limite de peso, jornada até 18h, máximo de 28 entregas por veículo e dezenas de códigos de ocorrência do sistema da transportadora.",
    longDescription:
      "Um robô coleta as cargas no sistema da transportadora a cada 30 minutos. O roteirizador ordena as cidades pelo vizinho mais próximo com distância e tempo reais do Google, encaixa entregas, troca de veículo ou abre novo carro quando estoura peso ou horário, e calcula o custo de cada rota com comparativo diário contra o realizado.",
    highlights: [
      "Em operação nas bases de Pouso Alegre, Juiz de Fora, Varginha e João Monlevade.",
      "Robô em Playwright coleta cargas no sistema da transportadora e envia para a API a cada 30 minutos.",
      "37 códigos de ocorrência tratados como bloqueio e regras especiais para outros cinco.",
      "Cálculo de custo por veículo: diária mais quilômetro ou valor fixo da rota.",
      "Tela de comparativo proposto contra real, com exportação e resumo para os grupos da operação."
    ],
    backstage: {
      title: "A cidade que tinha dois códigos",
      text: "Juiz de Fora estava cadastrada com um código de cidade e o sistema da transportadora gravava outro: 1.676 conhecimentos de transporte por mês caíam fora de qualquer rota sem exibir erro na tela. Após cruzar as tabelas e corrigir o mapeamento, às 5h da manhã o roteirizador já enxerga de 92% a 98% da carga do dia."
    },
    impact: [
      { value: "95%", label: "acerto contra o que saiu" },
      { value: "19.316", label: "entregas em junho" },
      { value: "4", label: "bases em operação" }
    ],
    stack: ["Laravel 12", "Next.js", "MySQL", "Python", "Playwright", "Google Distance Matrix", "Gemini"],
    thumbnail: "assets/media/shots/roteirizador-comparativo.jpg",
    screenshots: [
      { src: "assets/media/shots/roteirizador-comparativo.jpg", caption: "Comparativo diário entre frete e entregas propostos versus realizados" },
      { src: "assets/media/shots/roteirizador-painel.jpg", caption: "Painel operacional de roteirização por base e veículo" },
      { src: "assets/media/shots/roteirizador-dashboard.jpg", caption: "Visão consolidada de rotas, custos e ocupação" },
      { src: "assets/media/shots/roteirizador-mobile.jpg", caption: "Acompanhamento rápido da operação em tela mobile" }
    ],
    liveUrl: ""
  },
  {
    id: "monitor-salexpress",
    index: "03",
    featured: false,
    name: "Monitor Sal Express",
    client: "Sal Express",
    category: "Observabilidade & Infraestrutura",
    period: "2026",
    role: "Arquitetura e implementação completa",
    tagline: "Vigia 45 serviços e avisa no WhatsApp antes de alguém ligar reclamando.",
    problem:
      "Os sistemas da empresa caíam sem aviso prévio e o time só descobria pelo telefone do usuário — incluindo um agendamento do roteirizador que ficou parado desde 22 de junho sem ninguém notar.",
    longDescription:
      "Monitor dedicado com painel PWA instalável no celular, Web Push, WhatsApp e e-mail. Confere disco, memória, serviços do sistema, portas, páginas, certificados e agendamentos. Para jobs agendados, lê o log real em vez de confiar só no código de saída, e roda com um segundo servidor atuando como watchdog externo.",
    highlights: [
      "45 alvos em 12 grupos, com 8 tipos distintos de checagem.",
      "Evita falsos positivos: só alerta após falhas seguidas, respeita dependências e silencia na madrugada.",
      "Boletim diário no WhatsApp às 8h, 13h e 18h; fora disso só notifica quando há incidente.",
      "Watchdog externo em segundo servidor vigia se o próprio monitor continuar ativo."
    ],
    backstage: {
      title: "O primeiro dia no ar",
      text: "Logo nas primeiras horas de execução, o monitor detectou falhas reais no robô de coleta de cargas e em uma segunda automação que até então falhavam em silêncio — encerrando a rotina de descobrir quedas pelo telefone."
    },
    impact: [
      { value: "45", label: "serviços vigiados" },
      { value: "8", label: "tipos de checagem" },
      { value: "3", label: "canais de alerta" }
    ],
    stack: ["Python", "FastAPI", "PWA", "Web Push", "Evolution API", "systemd", "Linux"],
    thumbnail: "assets/media/shots/monitor-chamados.jpg",
    screenshots: [
      { src: "assets/media/shots/monitor-chamados.jpg", caption: "Painel de serviços com estado por grupo e incidentes ativos" },
      { src: "assets/media/shots/monitor-painel.jpg", caption: "Detalhamento de checagens, histórico e alertas" }
    ],
    liveUrl: ""
  },
  {
    id: "plataforma-dados",
    index: "04",
    featured: false,
    name: "Plataforma de Dados (Eixo)",
    client: "Sal Express",
    category: "Engenharia de Dados & Migração",
    period: "2026, em andamento",
    role: "Arquitetura de dados e pipeline",
    tagline: "Substitui um Pentaho legado por pipeline em camadas sem o BI perceber a troca.",
    problem:
      "Os relatórios gerenciais dependiam de scraper frágil, Pentaho, MySQL 5.7 e agendamentos soltos; quando uma carga quebrava, não havia rastreabilidade para saber em que etapa o dado parou.",
    longDescription:
      "Arquitetura em camadas (bronze, silver e gold pronta para BI) orquestrada em Dagster, modelada com dbt e armazenada no PostgreSQL 17. A camada final preserva os 174 nomes de colunas do legado para o BI migrar trocando apenas a string de conexão, com reconciliação linha a linha contra a base antiga.",
    highlights: [
      "8 milhões de linhas processadas com chave composta própria (números de documento repetem entre anos).",
      "Contratos tolerantes a evolução: quando a origem renomeou uma coluna, o alias absorveu sem quebrar o pipeline.",
      "Inclusão de nova fonte padronizada em cerca de 30 linhas declarativas.",
      "Portal interno com mapa de linhagem (Teia), quarentena e runbooks vivos."
    ],
    backstage: {
      title: "O log verde que mentia",
      text: "Uma ingestão passou três dias respondendo sucesso no status enquanto gravava zero linhas no destino. Desde esse episódio, toda validação no pipeline compara contagem de linhas e somatórios antes e depois de cada carga."
    },
    impact: [
      { value: "8 mi", label: "linhas na base" },
      { value: "174", label: "colunas preservadas" }
    ],
    stack: ["Python", "Dagster", "dbt", "PostgreSQL 17", "MinIO", "Playwright"],
    thumbnail: "assets/media/shots/in2-teia.jpg",
    screenshots: [
      { src: "assets/media/shots/in2-teia.jpg", caption: "Grafo de dependências (Teia) conectando ingestões, tabelas e runbooks" },
      { src: "assets/media/shots/in2-monitoramento.jpg", caption: "Painel de execução de jobs, quarentena e saúde das cargas" },
      { src: "assets/media/shots/in2-procedencia.jpg", caption: "Rastreabilidade e procedência linha a linha até o dado bruto" }
    ],
    liveUrl: ""
  },
  {
    id: "sistema-integrado",
    index: "05",
    featured: false,
    name: "Sistema Integrado & Iscas",
    client: "Sal Express",
    category: "Sistema Interno & Rastreamento",
    period: "2024 até hoje",
    role: "Desenvolvimento full stack",
    tagline: "Consolida 8 módulos internos da transportadora com controle de iscas rastreadoras criado do zero.",
    problem:
      "Cadastros de agregados, motoristas, veículos, pallets, canal de denúncias e os rastreadores escondidos nas cargas viviam espalhados entre planilhas e ferramentas isoladas.",
    longDescription:
      "Aplicação única em Laravel 12 e Next.js cobrindo 8 módulos administrativos e operacionais com design system interno documentado. O módulo de iscas monitora posição, status e tempo de inatividade de cada dispositivo na operação.",
    highlights: [
      "Mais de 180 rotas de API e 54 telas em operação.",
      "465 agregados, 602 motoristas e 527 veículos centralizados em base única.",
      "Regra de alerta prioriza automaticamente iscas paradas há mais de 2 dias."
    ],
    backstage: {
      title: "Do módulo isolado à base única",
      text: "Centralizar agregados, veículos e iscas no mesmo banco eliminou a redigitação entre setores e transformou um acompanhamento reativo por planilha em painel diário da gestão."
    },
    impact: [
      { value: "54", label: "telas" },
      { value: "180+", label: "rotas de API" }
    ],
    stack: ["Laravel 12", "Next.js", "MySQL", "Tailwind", "Cypress"],
    thumbnail: "assets/media/shots/iscas-dashboard.jpg",
    screenshots: [
      { src: "assets/media/shots/iscas-dashboard.jpg", caption: "Dashboard do módulo de iscas com alertas e localização" },
      { src: "assets/media/shots/sistema-ger-dashboard.jpg", caption: "Visão gerencial de indicadores e operação interna" },
      { src: "assets/media/shots/sistema-menu.jpg", caption: "Portal unificado de módulos operacionais" }
    ],
    liveUrl: ""
  },
  {
    id: "romaneio",
    index: "06",
    featured: false,
    name: "Romaneio (OCR + IA)",
    client: "Sal Express",
    category: "Automação Mobile & Visão Documental",
    period: "2025 até hoje",
    role: "Primeira versão e refatoração",
    tagline: "Motorista fotografa o romaneio e o sistema confere automaticamente se alguma nota ficou de fora.",
    problem:
      "Conferir romaneios em papel contra o sistema da transportadora era manual, lento e sujeito a deixar passarem notas fiscais divergentes ou ausentes.",
    longDescription:
      "Aplicativo mobile em React Native/Expo integrado a backend FastAPI: o motorista fotografa o documento físico, o pipeline aplica OCR (Tesseract) + validação por IA (Gemini), cruza os números extraídos com a base da transportadora e dispara o resultado por e-mail, WhatsApp e notificação na tela.",
    highlights: [
      "Leitura 7 vezes mais rápida após refatoração do fluxo de processamento.",
      "Relatórios automatizados para 14 clientes em 3 canais distintos.",
      "100% das imagens arquivadas com rastreabilidade no Amazon S3.",
      "API com 63 endpoints servindo aplicativo mobile e painel web."
    ],
    backstage: {
      title: "Por que a refatoração reduziu o tempo em 7x",
      text: "Ao separar upload S3, pré-processamento da imagem e extração estruturada em estágios enxutos, a conferência saiu de um gargalo síncrono lento para validação quase imediata ainda no pátio."
    },
    impact: [
      { value: "7x", label: "leitura mais rápida" },
      { value: "63", label: "endpoints" },
      { value: "14", label: "clientes nos relatórios" }
    ],
    stack: ["FastAPI", "Expo", "React Native", "Tesseract", "Gemini", "AWS S3"],
    thumbnail: "",
    screenshots: [],
    hasSchematic: true,
    liveUrl: ""
  }
];

window.RM_EXPERIENCE = [
  {
    period: "Dez 2024 — hoje",
    org: "Sal Express",
    role: "Engenharia de software, dados & automação (PJ)",
    summary: "Roteirizador diário, observabilidade de 45 serviços, OCR mobile de romaneios, nova plataforma de dados (Dagster/dbt) e sistema interno de 8 módulos."
  },
  {
    period: "2025 — hoje",
    org: "Fundação Ormeu Junqueira Botelho",
    role: "Responsável técnico único (PJ)",
    summary: "Plataforma completa de ingressos e controle de portaria dos museus e parques culturais, além de jogos interativos para eventos da Energisa."
  },
  {
    period: "2019 — 2023",
    org: "Agência Ram, Promove, Vel.IO & Autônomo",
    role: "Designer gráfico e diretor de arte",
    summary: "Quatro anos em peças digitais, impressos, vídeo e direção de arte de produto — origem do rigor visual aplicado hoje às interfaces da Rede Moinho."
  }
];

window.RM_EDUCATION = [
  { period: "2022 — 2029", title: "Engenharia de Computação", place: "CEFET-MG, campus Leopoldina" },
  { period: "2024 — 2026", title: "Técnico em Desenvolvimento de Sistemas", place: "SENAI Cataguases" },
  { period: "2026", title: "AWS Academy Cloud Foundations & Operations", place: "Treinamento oficial AWS" },
  { period: "2025", title: "Perícia Forense Computacional (40h)", place: "Universidade Cruzeiro do Sul" }
];
