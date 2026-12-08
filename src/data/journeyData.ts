type T = (fr: string, en: string) => string
export const getMilestones = (t: T) => [
    {
      id: 'm0',
      date: t('Avant 2023', 'Before 2023'),
      role: t('Digital & Création', 'Digital & Creation'),
      co: t('Graphisme, e-commerce, contenu digital', 'Graphic design, e-commerce, digital content'),
      d: t(
        'Déjà avant 2023, premières expériences dans le digital : graphisme, création visuelle, e-commerce et création de contenu. Une période qui apprend à créer, présenter et vendre en ligne.',
        'Already before 2023, first experiences in digital: graphic design, visual creation, e-commerce and content creation. A period focused on creating, presenting and selling online.'
      ),
      skills: [t("Graphisme", "Graphic design"), t("E-commerce", "E-commerce"), t("Création de contenu", "Content creation"), t("Produits digitaux", "Digital products")],
    },
    {
      id: 'm1',
      date: '2023 — 2024',
      role: t('Informatique & Systèmes', 'Computing & Systems'),
      co: t('Maintenance & administration système', 'Maintenance & system administration'),
      d: t(
        'Formation en maintenance informatique : installation, configuration et dépannage sur Windows, Linux et Ubuntu. Une vraie base pour comprendre ce qui se passe derrière les logiciels.',
        'Training in computer maintenance: installation, configuration and troubleshooting on Windows, Linux and Ubuntu. A real foundation for understanding what happens behind the software.'
      ),
      skills: [t("Windows / Linux / Ubuntu", "Windows / Linux / Ubuntu"), t("Terminal", "Terminal"), t("Configuration système", "System setup"), t("Dépannage", "Troubleshooting")],
    },
    {
      id: 'm2',
      date: '2024',
      role: t('Entrée dans le Développement', 'Entering Development'),
      co: t('Fondamentaux du développement web', 'Web development fundamentals'),
      d: t(
        'Passage du digital à la programmation : découverte des fondamentaux du développement web avant de construire de vraies applications.',
        'Transition from digital to programming: discovering web development fundamentals before building real applications.'
      ),
      skills: [t("HTML / CSS / JS", "HTML / CSS / JS"), t("Logique de programmation", "Programming logic")],
    },
    {
      id: 'm3',
      date: '2024 — 2025',
      role: t('Spécialisation Frontend', 'Frontend Specialization'),
      co: t('Interfaces modernes & interactives', 'Modern & interactive interfaces'),
      d: t(
        'Spécialisation en développement Frontend : interfaces modernes, responsives et interactives avec React, Vite, Tailwind CSS et TypeScript.',
        'Frontend development specialization: modern, responsive and interactive interfaces with React, Vite, Tailwind CSS and TypeScript.'
      ),
      skills: [t("React", "React"), t("Vite", "Vite"), t("Tailwind CSS", "Tailwind CSS"), t("TypeScript", "TypeScript"), t("Animations", "Animations")],
    },
    {
      id: 'm4',
      date: '2025',
      role: t('Backend & Fullstack', 'Backend & Fullstack'),
      co: t('API, bases de données, architecture', 'APIs, databases, architecture'),
      d: t(
        'Approfondissement du Backend : API, bases de données, authentification, logique métier. Une évolution vers un profil Fullstack, capable de gérer une application de bout en bout.',
        'Deepening Backend skills: APIs, databases, authentication, business logic. An evolution toward a Fullstack profile, able to handle an application end-to-end.'
      ),
      skills: [t("API REST", "REST APIs"), t("Bases de données", "Databases"), t("Authentification", "Authentication"), t("Architecture", "Architecture")],
    },
    {
      id: 'm5',
      date: '2025',
      role: t('Web & Mobile', 'Web & Mobile'),
      co: t('Produits multiplateformes', 'Cross-platform products'),
      d: t(
        'Élargissement vers le développement mobile, pour créer des produits accessibles aussi bien sur le Web que sur mobile.',
        'Expansion into mobile development, to build products accessible on both the Web and mobile.'
      ),
      skills: [t("Développement mobile", "Mobile development"), t("Multiplateforme", "Cross-platform")],
    },
    {
      id: 'm6',
      date: '2025 — 2026',
      role: t('Git & GitHub', 'Git & GitHub'),
      co: t('Gestion de projet & collaboration', 'Project management & collaboration'),
      d: t(
        'Maîtrise de Git et GitHub : gestion des versions, branches, pull requests, workflows de développement et déploiement — le passage à une vraie gestion de projet.',
        'Mastery of Git and GitHub: version control, branches, pull requests, development workflows and deployment — the shift to real project management.'
      ),
      skills: [t("Git", "Git"), t("GitHub", "GitHub"), t("Branches & PR", "Branches & PR"), t("Workflows CI/CD", "Workflows CI/CD")],
    },
    {
      id: 'm7',
      date: '2026',
      role: t('Sécurité', 'Security'),
      co: t('Sécurisation des applications', 'Application security'),
      d: t(
        'Renforcement des compétences en sécurité : authentification, autorisations, protection des API et bonnes pratiques pour construire des applications plus sûres.',
        'Strengthening security skills: authentication, authorization, API protection and best practices for building safer applications.'
      ),
      skills: [t("Authentification & Autorisation", "Authentification & Autorisation"), t("Protection API", "Protection API"), t("Bonnes pratiques", "Bonnes pratiques")],
    },
    {
      id: 'm8',
      date: '2026',
      role: t('Intelligence Artificielle', 'Artificial Intelligence'),
      co: t('Intégration IA dans les applications', 'AI integration in applications'),
      d: t(
        'Intégration de l\'intelligence artificielle dans les applications : au-delà de l\'usage de l\'IA pour générer du code, la création de fonctionnalités basées sur l\'IA.',
        'Integrating artificial intelligence into applications: beyond using AI to generate code, building actual AI-powered features.'
      ),
      skills: [t("Intégration IA", "AI integration"), t("Fonctionnalités IA", "AI features")],
    },
    {
      id: 'm9',
      date: t('2026 — Présent', '2026 — Present'),
      role: t('Automatisation', 'Automation'),
      co: t('Systèmes connectés & processus automatisés', 'Connected systems & automated processes'),
      d: t(
        'Aujourd\'hui, connecter différents outils et services pour automatiser des tâches et construire des systèmes capables d\'exécuter des processus avec moins d\'intervention humaine.',
        'Today, connecting different tools and services to automate tasks and build systems capable of running processes with less human intervention.'
      ),
      skills: [t("Automatisation", "Automation"), t("Intégrations API", "API integrations"), t("Systèmes connectés", "Connected systems")],
    },
  ]
