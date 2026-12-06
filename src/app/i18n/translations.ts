import { Locale } from './locale';

export interface UiStrings {
  meta: { title: string; description: string };
  nav: { about: string; skills: string; experience: string; projects: string; blog: string; contact: string; hire: string; language: string; menu: string; close: string; main: string; mobile: string; };
  hero: { available: string; greeting: string; intro: string; viewWork: string; contactMe: string; codeComment: string; codeResult: string; years: string; experience: string; projects: string; clients: string; coffee: string; };
  about: { colon: string; eyebrow: string; title: string; titleAccent: string; iAm: string; basedIn: string; specialize: string; backends: string; frontends: string; p2: string; downloadCv: string; cvFile: string; whatIDo: string; frontendDesc: string; backendDesc: string; devopsDesc: string; ai: string; aiDesc: string; motto: string; };
  skills: { eyebrow: string; title: string; titleAccent: string; subtitle: string; };
  experience: { eyebrow: string; title: string; titleAccent: string; };
  projects: { eyebrow: string; title: string; titleAccent: string; subtitle: string; all: string; demo: string; };
  common: { collapse: string; showMore: string; showLess: string; showCode: string; hideCode: string; };
  blog: { eyebrow: string; title: string; titleAccent: string; subtitle: string; readArticle: string };
  article: {
    backToArticles: string;
    backToHome: string;
    notFoundTitle: string;
    notFoundText: string;
    otherArticles: string;
    share: string;
    copyLink: string;
    copied: string;
    backToTop: string;
  };
  education: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    educationTitle: string;
    certificationsTitle: string;
    languagesTitle: string;
    current: string;
  };
  contact: { eyebrow: string; title: string; titleAccent: string; subtitle: string; namePlaceholder: string; emailPlaceholder: string; subjectPlaceholder: string; messagePlaceholder: string; send: string; sending: string; thanks: string; sent: string; error: string; defaultSubject: string; info: string; availability: string; emailMe: string; services: string; servicesList: string; };
  footer: { backToTop: string; };
}

export const UI: Record<Locale, UiStrings> = {
  fr: {
    meta: {
      title: "Wassel Aguech – Développeur Web Full Stack (Java, Angular) | Tunis",
      description:
        "Wassel Aguech, développeur web full stack à Tunis : sites web et applications sur mesure en Java, Spring Boot et Angular. Portfolio, projets et contact."
    },
    nav: {
      about: "À propos",
      skills: "Compétences",
      experience: "Parcours",
      projects: "Projets",
      blog: "Blog",
      contact: "Contact",
      hire: "Recrutez-moi",
      language: "Passer en anglais",
      menu: "Ouvrir le menu",
      close: "Fermer le menu",
      main: "Navigation principale",
      mobile: "Navigation mobile"
    },
    hero: {
      available: "Disponible en freelance et à temps plein",
      greeting: "Bonjour, je suis",
      intro: "Je crée des applications web rapides, sécurisées et évolutives, des API REST aux interfaces Angular soignées, livrées avec Docker.",
      viewWork: "Voir mes projets →",
      contactMe: "Me contacter",
      codeComment: "// profil développeur full stack",
      codeResult: "livraison 2x plus rapide 🚀",
      years: "2+ ans",
      experience: "d'expérience",
      projects: "Projets réalisés",
      clients: "Clients satisfaits",
      coffee: "Cafés consommés"
    },
    about: {
      colon: " :",
      eyebrow: "À propos de moi",
      title: "Coder avec",
      titleAccent: "passion et précision",
      iAm: "Je suis",
      basedIn: "basé à",
      specialize: "Je me spécialise dans les back-ends",
      backends: "et les front-ends",
      frontends: ", avec Docker pour des déploiements propres.",
      p2: "J'utilise le développement assisté par IA pour livrer plus vite sans sacrifier la qualité : meilleurs tests, meilleure documentation, meilleure expérience utilisateur. Quand je ne code pas, j'apprends la conception de systèmes ou je contribue à l'open source.",
      downloadCv: "Télécharger mon CV 📄",
      cvFile: "CV_Wassel_Aguech_FR.pdf",
      whatIDo: "Ce que je fais",
      frontendDesc: "Angular, TypeScript, RxJS, PWA responsive",
      backendDesc: "Spring Boot, REST, sécurité JWT, JPA",
      devopsDesc: "Docker, CI/CD, Nginx, déploiement Linux",
      ai: "Méthode IA",
      aiDesc: "prompt engineering, revue de code, génération de tests",
      motto: "code propre • principes SOLID • agile"
    },
    skills: {
      eyebrow: "Compétences",
      title: "Compétences",
      titleAccent: "technique",
      subtitle: "Des outils éprouvés que j'utilise au quotidien."
    },
    experience: {
      eyebrow: "Expérience",
      title: "Mon",
      titleAccent: "parcours"
    },
    projects: {
      eyebrow: "Projets",
      title: "Projets",
      titleAccent: "réalisés",
      subtitle: "3 projets réels tirés de mon CV, à filtrer par catégorie.",
      all: "Tous",
      demo: "Démo"
    },
    common: {
      collapse: "Replier la section",
      showMore: "Voir plus ▼",
      showLess: "Voir moins ▲",
      showCode: "Voir le code ▼",
      hideCode: "Masquer le code ▲"
    },
    blog: {
      eyebrow: 'Blog',
      title: 'Derniers',
      titleAccent: 'articles',
      subtitle: "Je partage ce que j'apprends sur Java, Angular & l'IA.",
      readArticle: 'Lire l\'article →'
    },
    article: {
      backToArticles: '← Retour aux articles',
      backToHome: "← Retour à l'accueil",
      notFoundTitle: 'Article introuvable',
      notFoundText: "Cet article n'existe pas ou a été déplacé.",
      otherArticles: 'Autres articles',
      share: 'Partager :',
      copyLink: 'Copier le lien',
      copied: 'Lien copié !',
      backToTop: 'Haut'
    },
    education: {
      eyebrow: 'Formation',
      title: 'Formation et',
      titleAccent: 'certifications',
      subtitle: 'Mon parcours académique, mes certifications et les langues que je pratique.',
      educationTitle: 'Diplômes',
      certificationsTitle: 'Certifications',
      languagesTitle: 'Langues',
      current: 'En cours'
    },
    contact: {
      eyebrow: "Contact",
      title: "Construisons",
      titleAccent: "quelque chose de grand",
      subtitle: "Ouvert au freelance, au temps plein et aux collaborations. Je réponds sous 24 h.",
      namePlaceholder: "Votre nom *",
      emailPlaceholder: "Votre e-mail *",
      subjectPlaceholder: "Type de projet (ex. e-commerce)",
      messagePlaceholder: "Parlez-moi de votre projet...",
      send: "Envoyer le message ✉️",
      sending: "Envoi en cours... ⏳",
      thanks: "Merci",
      sent: "Votre message a bien été envoyé.",
      error: "L'envoi a échoué. Veuillez réessayer.",
      defaultSubject: "Contact portfolio de",
      info: "Coordonnées",
      availability: "Disponible : du lundi au samedi",
      emailMe: "M'écrire",
      services: "Services rapides",
      servicesList: "Pages vitrines • Applications métier • API REST • Déploiement Docker • Correction de bugs • Intégration IA"
    },
    footer: {
      backToTop: "↑ retour en haut"
    },
  },
  en: {
    meta: {
      title: "Wassel Aguech – Full-Stack Web Developer (Java, Angular) | Tunis",
      description:
        "Wassel Aguech, full-stack web developer in Tunis: custom websites and web apps built with Java, Spring Boot and Angular. Portfolio, projects and contact."
    },
    nav: {
      about: "About",
      skills: "Skills",
      experience: "Experience",
      projects: "Projects",
      blog: "Blog",
      contact: "Contact",
      hire: "Hire Me",
      language: "Switch to French",
      menu: "Open menu",
      close: "Close menu",
      main: "Main navigation",
      mobile: "Mobile navigation"
    },
    hero: {
      available: "Available for freelance & full-time",
      greeting: "Hello, I'm",
      intro: "I build fast, secure & scalable web apps — from REST APIs to pixel-perfect Angular UIs, shipped with Docker.",
      viewWork: "View My Work →",
      contactMe: "Contact Me",
      codeComment: "// full-stack developer profile",
      codeResult: "2x faster delivery 🚀",
      years: "2+ yrs",
      experience: "Experience",
      projects: "Projects built",
      clients: "Happy clients",
      coffee: "Coffee consumed"
    },
    about: {
      colon: ":",
      eyebrow: "About Me",
      title: "Coding with",
      titleAccent: "passion & precision",
      iAm: "I'm",
      basedIn: "based in",
      specialize: "I specialize in",
      backends: " backends and",
      frontends: " frontends, with Docker for clean deployments.",
      p2: "I use AI-assisted development to ship faster without sacrificing quality: better tests, better docs, better UX. When I'm not coding, I'm learning system design or contributing to open source.",
      downloadCv: "Download CV 📄",
      cvFile: "CV_Wassel_Aguech_EN.pdf",
      whatIDo: "What I do",
      frontendDesc: "Angular, TypeScript, RxJS, responsive PWA",
      backendDesc: "Spring Boot, REST, Security JWT, JPA",
      devopsDesc: "Docker, CI/CD, Nginx, Linux deploy",
      ai: "AI Workflow",
      aiDesc: "prompt engineering, code review, test gen",
      motto: "clean code • solid principles • agile"
    },
    skills: {
      eyebrow: "Skills",
      title: "Tech",
      titleAccent: "Skills",
      subtitle: "Battle-tested tools I use daily."
    },
    experience: {
      eyebrow: "Experience",
      title: "My",
      titleAccent: "journey"
    },
    projects: {
      eyebrow: "Projects",
      title: "Featured",
      titleAccent: "work",
      subtitle: "3 real projects from my CV — filter by stack.",
      all: "All",
      demo: "Demo"
    },
    common: {
      collapse: "Collapse section",
      showMore: "Show more ▼",
      showLess: "Show less ▲",
      showCode: "Show code ▼",
      hideCode: "Hide code ▲"
    },
    blog: {
      eyebrow: 'Blog',
      title: 'Latest',
      titleAccent: 'articles',
      subtitle: 'I share what I learn about Java, Angular & AI.',
      readArticle: 'Read article →'
    },
    article: {
      backToArticles: '← Back to articles',
      backToHome: '← Back to home',
      notFoundTitle: 'Article not found',
      notFoundText: 'This article does not exist or has been moved.',
      otherArticles: 'Other articles',
      share: 'Share:',
      copyLink: 'Copy link',
      copied: 'Link copied!',
      backToTop: 'Top'
    },
    education: {
      eyebrow: 'Education',
      title: 'Education and',
      titleAccent: 'certifications',
      subtitle: 'My academic background, certifications and the languages I speak.',
      educationTitle: 'Degrees',
      certificationsTitle: 'Certifications',
      languagesTitle: 'Languages',
      current: 'In progress'
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's build",
      titleAccent: "something great",
      subtitle: "Open for freelance, full-time & collaboration. I reply within 24h.",
      namePlaceholder: "Your name *",
      emailPlaceholder: "Your email *",
      subjectPlaceholder: "Project type (e.g. E-commerce)",
      messagePlaceholder: "Tell me about your project...",
      send: "Send Message ✉️",
      sending: "Sending... ⏳",
      thanks: "Thank you",
      sent: "Your message has been sent successfully.",
      error: "Failed to send your message. Please try again.",
      defaultSubject: "Portfolio contact from",
      info: "Contact info",
      availability: "Available: Mon–Sat",
      emailMe: "Email me",
      services: "Quick services",
      servicesList: "Landing pages • Business apps • REST APIs • Docker deploy • Bug fixes • AI integration"
    },
    footer: {
      backToTop: "↑ back to top"
    },
  }
};
