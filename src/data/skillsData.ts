type T = (fr: string, en: string) => string
export const getCategories = (t: T) => [
    {
      id: 'langs',
      label: t('Langages & Core Logic', 'Languages & Core Logic'),
      skills: [
        { n: 'TypeScript', color: '#3178C6', lvl: t('Avancé', 'Advanced'), pct: 90, d: t('Code plus sûr et maintenable avec un typage statique puissant.', 'Safer, maintainable code with powerful static typing.'), tags: ['Type Safety', 'OOP', 'ES6+'] },
        { n: 'Python', color: '#3776AB', lvl: t('Avancé', 'Advanced'), pct: 85, d: t('Langage polyvalent pour l\'IA, la data et l\'automatisation.', 'Versatile language for AI, data and automation.'), tags: ['Data Science', 'Automation', 'AI/ML'] },
        { n: 'C / C++', color: '#00599C', lvl: t('Intermédiaire', 'Intermediate'), pct: 70, d: t('Performance et contrôle pour les applications complexes.', 'Performance and control for complex applications.'), tags: ['STL', 'Algorithmie', 'Performance'] },
        { n: 'PHP', color: '#777BB4', lvl: t('Avancé', 'Advanced'), pct: 85, d: t('Développement web robuste et flexible pour des projets scalables.', 'Robust, flexible web development for scalable projects.'), tags: ['Laravel', 'Symfony', 'API'] },
        { n: 'Go (Golang)', color: '#00ADD8', lvl: t('Intermédiaire', 'Intermediate'), pct: 65, d: t('Services concurrents, micro-outils CLI ultra rapides.', 'Concurrent services, ultra-fast CLI micro-tools.'), tags: ['Goroutines', 'CLI', 'HTTP'] },
        { n: 'Bash / Shell', color: '#4EAA25', lvl: t('Avancé', 'Advanced'), pct: 80, d: t('Automatisation Linux, scripts d\'administration, CI/CD.', 'Linux automation, admin scripts, CI/CD.'), tags: ['Automatisation', 'Cron', 'CI/CD'] },
        { n: 'SQL & NoSQL', color: '#4169E1', lvl: t('Avancé', 'Advanced'), pct: 90, d: t('PostgreSQL, Supabase, MySQL, MongoDB, requêtes optimisées.', 'PostgreSQL, Supabase, MySQL, MongoDB, optimized queries.'), tags: ['PostgreSQL', 'RLS', 'Index'] },
      ],
    },
    {
      id: 'cyber',
      label: t('Cyber-Sécurité & Protection', 'Cybersecurity & Auditing'),
      skills: [
        { n: 'Audit & PenTesting Web', color: '#EF4444', lvl: t('Avancé', 'Advanced'), pct: 80, d: t('Détection de vulnérabilités OWASP Top 10, injections SQL, XSS, CSRF.', 'OWASP Top 10 vulnerability assessment, SQLi, XSS, CSRF checks.'), tags: ['OWASP', 'XSS', 'SQLi'] },
        { n: 'Sécurisation APIs & Tokens', color: '#3B82F6', lvl: t('Avancé', 'Advanced'), pct: 90, d: t('Authentification JWT, OAuth2, Rate Limiting, hachage bcrypt/Argon2.', 'JWT auth, OAuth2, Rate Limiting, bcrypt/Argon2 hashing.'), tags: ['JWT', 'OAuth2', 'Bcrypt'] },
        { n: 'Hardening Serveur', color: '#F59E0B', lvl: t('Avancé', 'Advanced'), pct: 80, d: t('Configuration UFW/Firewall, SSL/TLS, Cloudflare WAF.', 'UFW/Firewall setup, SSL/TLS, Cloudflare WAF.'), tags: ['Firewall', 'SSL/TLS', 'WAF'] },
        { n: 'Chiffrement & Données', color: '#8B5CF6', lvl: t('Avancé', 'Advanced'), pct: 80, d: t('Protection des paiements Mobile Money, webhooks signés.', 'Mobile Money payment protection, signed webhooks.'), tags: ['Crypto', 'Webhooks', 'Mobile Money'] },
      ],
    },
    {
      id: 'frontend',
      label: t('Frontend & Création UI', 'Frontend & UI Creation'),
      skills: [
        { n: 'React 18 & Vite', color: '#61DAFB', lvl: t('Avancé', 'Advanced'), pct: 90, d: t('Interfaces modernes et performantes pour le web.', 'Modern, high-performance web interfaces.'), tags: ['Hooks', 'Redux', 'Next.js'] },
        { n: 'Tailwind CSS & Motion', color: '#38BDF8', lvl: t('Avancé', 'Advanced'), pct: 90, d: t('Design systems réactifs, Framer Motion, micro-interactions.', 'Responsive design systems, Framer Motion, micro-interactions.'), tags: ['Design System', 'Framer Motion', 'Responsive'] },
        { n: 'Cloudflare & Vercel', color: '#000000', lvl: t('Avancé', 'Advanced'), pct: 80, d: t('Déploiement Edge, gestion DNS, Workers, architectures CDN.', 'Edge deployments, DNS management, Workers, CDN architectures.'), tags: ['CDN', 'DNS', 'Workers'] },
        { n: 'E-Commerce Custom UI', color: '#F59E0B', lvl: t('Avancé', 'Advanced'), pct: 85, d: t('Boutiques sur-mesure, paniers dynamiques, checkout Mobile Money.', 'Tailored stores, dynamic carts, Mobile Money checkout.'), tags: ['Panier', 'Checkout', 'Mobile Money'] },
      ],
    },
    {
      id: 'backend',
      label: t('Backend & Cloud Africa', 'Backend & Africa Cloud'),
      skills: [
        { n: 'Node.js & Express', color: '#5FA04E', lvl: t('Avancé', 'Advanced'), pct: 88, d: t('API rapides et scalables avec un écosystème puissant.', 'Fast, scalable APIs with a powerful ecosystem.'), tags: ['Express.js', 'MongoDB', 'JWT'] },
        { n: 'REST APIs', color: '#60A5FA', lvl: t('Avancé', 'Advanced'), pct: 85, d: t('Intégrations et communication avec des services externes.', 'Integrations and communication with external services.'), tags: ['JSON', 'OAuth2', 'Swagger'] },
        { n: 'Supabase & PostgreSQL', color: '#3ECF8E', lvl: t('Avancé', 'Advanced'), pct: 90, d: t('RLS policies, Realtime DB, Storage, Edge Functions.', 'RLS policies, Realtime DB, Storage, Edge Functions.'), tags: ['RLS', 'Realtime', 'Edge Functions'] },
        { n: 'Passerelles Mobile Money', color: '#F59E0B', lvl: t('Avancé', 'Advanced'), pct: 85, d: t('Intégration CinetPay, Orange Money, Moov Money, webhooks sécurisés.', 'CinetPay, Orange Money, Moov Money integration, secured webhooks.'), tags: ['CinetPay', 'Orange Money', 'Webhooks'] },
        { n: 'Firebase & NoSQL', color: '#F5820D', lvl: t('Intermédiaire', 'Intermediate'), pct: 75, d: t('Backend-as-a-Service pour des applications mobiles et web.', 'Backend-as-a-Service for mobile and web apps.'), tags: ['Auth', 'Firestore', 'Hosting'] },
      ],
    },
    {
      id: 'auto',
      label: t('IA, Automation & Digital', 'AI, Automation & Digital'),
      skills: [
        { n: 'WhatsApp Business API', color: '#25D366', lvl: t('Intermédiaire', 'Intermediate'), pct: 70, d: t('Notifications et messagerie pour une meilleure communication client.', 'Notifications and messaging for better client communication.'), tags: ['Webhooks', 'Messages', 'Automatisation'] },
        { n: 'Gemini AI SDK', color: '#8E75FF', lvl: t('Intermédiaire', 'Intermediate'), pct: 65, d: t('Intégration de l\'IA multimodale pour des applications intelligentes.', 'Multimodal AI integration for smart applications.'), tags: ['LLM', 'Multimodal', 'API'] },
        { n: 'Création & Branding', color: '#EC4899', lvl: t('Avancé', 'Advanced'), pct: 80, d: t('Conception de supports visuels, identités de marque.', 'Visual assets design, brand identities.'), tags: ['Identité', 'Visuels', 'Présentations'] },
      ],
    },
  ]
