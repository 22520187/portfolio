import { PortfolioData } from '../models/portfolio.model';

/**
 * Portfolio content structured from Bui Khanh Dang's CV.
 * Update social profile / project repository URLs when ready.
 */
export const PORTFOLIO_MOCK_DATA: PortfolioData = {
  brandTitle: 'Bui Khanh Dang',
  navItems: [
    { id: 'home', label: 'Home', icon: 'home' },
    { id: 'about', label: 'About', icon: 'about' },
    { id: 'architecture', label: 'Architecture', icon: 'architecture' },
    { id: 'experience', label: 'Experience', icon: 'experience' },
    { id: 'projects', label: 'Projects', icon: 'projects' },
    { id: 'skills', label: 'Skills', icon: 'skills' },
    { id: 'contact', label: 'Contact', icon: 'contact' },
  ],
  socialLinks: [
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/%C4%91ang-b%C3%B9i-kh%C3%A1nh-889bbb37b',
      icon: 'linkedin',
    },
    {
      label: 'GitHub',
      url: 'https://github.com/22520187',
      icon: 'github',
    },
    {
      label: 'Email Me',
      url: '#contact',
      icon: 'email',
      isEmail: true,
    },
  ],
  hero: {
    eyebrow: 'Ho Chi Minh City, VN • 1+ YEARS EXPERIENCE • JAVA / SPRING BOOT',
    name: 'Bui Khanh Dang',
    role: 'Backend & Full Stack Software Engineer',
    tagline:
      'Full Stack Software Engineer with 1+ years of hands-on experience building production-grade banking systems for Eximbank at FPT Information System, specializing in Java, Spring Boot 3, Kafka, Redis, and Angular.',
    email: '22520187@gm.uit.edu.vn',
    location: 'Ho Chi Minh City, VN',
    availability: 'Open to Backend & Full Stack Software Engineer Roles',
    cvUrl: '/cv/Bui_Khanh_Dang_Resume_v1.pdf.pdf',
    // Replace with your real portrait photo in public/avatar/ (e.g. '/avatar/avatar.jpg')
    avatarUrl: '/avatar/avatar1.jpg',
    avatarName: 'Bùi Khánh Đang',
    avatarTitle: 'Full Stack Software Engineer @ FPT IS',
  },
  about: {
    tag: 'ABOUT ME',
    title: 'Building reliable fintech & enterprise systems.',
    blocks: [
      {
        title: 'Summary',
        paragraphs: [
          'Full Stack Software Engineer with 1+ years of hands-on experience — progressing from Software Engineer Intern to Full Stack Software Engineer at FPT Information System (FIS) — delivering production-grade banking systems for Eximbank.',
          'With a strong foundation in Java, Spring Boot 3, Apache Kafka, Redis, and Angular Nx micro-frontends, alongside a Bachelor’s degree in Software Engineering from University of Information Technology (VNU-HCM), I am passionate about building reliable, high-concurrency transaction workflows within the Fintech & Banking domains.',
        ],
      },
      {
        title: 'Engineering Focus',
        paragraphs: [
          'My daily work spans designing secure REST APIs with ES256 JWT and RBAC, abstracting core-banking payloads through internal ESB integrations, migrating legacy Liferay/JSP modules to Angular Module Federation, and hardening codebases against OWASP security findings and PII leaks.',
        ],
      },
    ],
    education: [
      {
        degree: 'B.S. in Software Engineering',
        school: 'University of Information Technology (VNU-HCM)',
        period: 'Sep 2022 — Jun 2026',
        gpa: 'Graduated with Distinction (2026)',
        highlights:
          'Core focus: Software Architecture, Database Design, Microservices, Design Patterns, Distributed Systems & Web Engineering.',
      },
    ],
    certifications: [
      {
        name: 'English — TOEIC',
        issuer: 'ETS / IIG Vietnam',
        scoreOrLevel: '600',
        year: 'Language',
        note: 'Comfortable reading technical documentation, API specifications, and collaborating in software engineering workflows.',
      },
    ],
    kpis: [
      { value: '1+ Yr', label: 'Fintech & Banking Experience' },
      { value: '14', label: 'Spring Boot 3 Banking Services' },
      { value: '11', label: 'Angular Micro-Frontends' },
      { value: 'TOEIC 600', label: 'English Proficiency' },
      { value: 'Distinction', label: 'B.S. Software Engineering (UIT)' },
    ],
  },
  architecture: {
    tag: 'ARCHITECTURE',
    title: 'How I design resilient & secure banking systems.',
    description:
      'From ESB core-banking abstraction to Angular Nx micro-frontends and event-driven async pipelines, I build systems with clear boundaries, data privacy, and predictable transaction flows.',
    workflowSteps: [
      {
        title: 'Analyze Domain',
        description: 'Align teller, customer & maker-checker business rules.',
        icon: 'search',
      },
      {
        title: 'Abstract Core',
        description: 'Decouple business services from Core/ESB payloads.',
        icon: 'layers',
      },
      {
        title: 'Build Full Stack',
        description: 'Deliver Spring Boot 3 APIs & Angular micro-frontends.',
        icon: 'code',
      },
      {
        title: 'Harden Security',
        description: 'Enforce ES256 JWT, RBAC, OWASP fixes & PII masking.',
        icon: 'shield',
      },
      {
        title: 'Ship & Scale',
        description: 'Stream events via Kafka/RabbitMQ & GitLab CI/CD.',
        icon: 'rocket',
      },
    ],
    patterns: [
      {
        id: 'banking-microservices',
        title: 'Banking Microservices & ESB Integration',
        badge: 'Fintech Core',
        summary:
          '14-service Spring Boot 3 banking architecture with ES256 JWT + RBAC, maker-checker approval workflows, and an internal ESB integration layer that isolates core-banking payloads from domain logic.',
        layers: [
          {
            name: 'API Gateway & Security',
            detail: 'Spring Security, ES256 JWT verification, RBAC & OWASP input validation',
          },
          {
            name: 'Domain Business Services',
            detail: 'CASA account opening, freeze/unfreeze, lien & scheme transfer workflows',
          },
          {
            name: 'ESB Integration Adapter',
            detail: 'Abstracts core-banking specific payloads & keeps Core/ESB sync consistent',
          },
          {
            name: 'Oracle Persistence & Audit',
            detail: 'Spring Data JPA, SQL tuning & PII log masking for privacy compliance',
          },
        ],
        principles: [
          'Strict separation between domain DTOs and Core Banking ESB schemas',
          'Maker-checker state validation for sensitive teller & CASA operations',
          'PII masking across application logs & remediation of security scan findings',
        ],
        tags: ['Java', 'Spring Boot 3', 'Oracle', 'ES256 JWT', 'ESB'],
      },
      {
        id: 'angular-microfrontend',
        title: 'Angular Nx Micro-Frontend Migration',
        badge: 'Frontend Arch',
        summary:
          'Migrated legacy Liferay/JSP banking portals into modular Angular Nx micro-frontends using Module Federation and a shared UI component library.',
        layers: [
          {
            name: 'Host Shell (Module Federation)',
            detail: 'Dynamic remote loading, unified auth context & routing across workflows',
          },
          {
            name: 'Domain Micro-Frontends (11 Apps)',
            detail: 'Independent teller, customer & admin feature modules in an Nx monorepo',
          },
          {
            name: 'Shared UI & Design System',
            detail: 'Reusable tables, maker-checker forms & Ant Design / Tailwind components',
          },
          {
            name: 'Typed API Integration',
            detail: 'Strict TypeScript contracts synchronized with Spring MVC REST endpoints',
          },
        ],
        principles: [
          'Shared UI library reused across 11 micro-frontends for visual & UX consistency',
          'Independent team deployment boundaries powered by Nx & Module Federation',
          'Clean Figma-to-code handoff and responsive validation with QC teams',
        ],
        tags: ['Angular', 'Nx Monorepo', 'Module Federation', 'TypeScript'],
      },
      {
        id: 'event-rag-async',
        title: 'Event-Driven & AI RAG Async Pipeline',
        badge: 'Messaging & AI',
        summary:
          'Decoupling real-time communication and AI processing using RabbitMQ/Kafka message brokers, WebSocket/STOMP, Redis caching, and FastAPI LangChain RAG services.',
        layers: [
          {
            name: 'Core Spring Boot & WebSocket',
            detail: 'Community forum, real-time lawyer chat over STOMP & REST endpoints',
          },
          {
            name: 'Message Broker (RabbitMQ / Kafka)',
            detail: 'Buffered async tasks for AI content moderation & event streaming',
          },
          {
            name: 'FastAPI + LangChain RAG Engine',
            detail: 'Retrieves Vietnamese legal citations & answers over uploaded PDF contracts',
          },
          {
            name: 'PostgreSQL & Redis Layer',
            detail: 'Relational persistence paired with low-latency caching & session state',
          },
        ],
        principles: [
          'Async RabbitMQ moderation keeps user-facing chat & forum APIs fast',
          'Grounded RAG responses citing Vietnamese law & exact PDF contract context',
          'Containerized multi-service orchestration via Docker & Docker Compose',
        ],
        tags: ['Spring Boot', 'RabbitMQ', 'Kafka', 'Redis', 'LangChain'],
      },
    ],
  },
  experience: {
    tag: 'EXPERIENCE',
    title: 'Production banking experience at FPT Information System.',
    description:
      'Over 1 year of continuous growth at FPT Information System (FIS) — from Intern to Full Stack Software Engineer — building and securing enterprise banking platforms for Eximbank.',
    items: [
      {
        id: 'exp-teller',
        role: 'Full Stack Software Engineer — Teller Platform, Eximbank',
        company: 'FPT Information System (FIS)',
        location: 'Ho Chi Minh City',
        period: 'May 2026 — Sep 2026',
        type: 'Full-Time',
        summary:
          'Delivered end-to-end full-stack features across a 14-service Spring Boot 3 banking platform and Angular Nx micro-frontends covering teller, customer, and admin workflows.',
        highlights: [
          'Built secure REST APIs (Spring MVC, Spring Data JPA, Oracle) with ES256 JWT authentication and RBAC; integrated business services with core banking through an internal ESB, abstracting core-specific payloads from business logic.',
          'CASA Account: Developed account opening, freeze/unfreeze, lien, and scheme transfer features end to end — from Oracle schema and Spring Boot APIs to Angular UI — with maker-checker workflows and Core/ESB sync.',
          'Micro-frontend Migration: Contributed to the Liferay/JSP → Angular Module Federation migration and to a shared UI library reused across 11 micro-frontends; implemented PII log masking for data-privacy compliance.',
        ],
        technologies: [
          { name: 'Java', color: '#ED8B00' },
          { name: 'Spring Boot 3', color: '#6DB33F' },
          { name: 'Angular', color: '#DD0031' },
          { name: 'Oracle', color: '#F80000' },
          { name: 'ES256 JWT', color: '#d4a5c7' },
          { name: 'ESB', color: '#38BDF8' },
        ],
      },
      {
        id: 'exp-cib',
        role: 'Full Stack Software Engineer — Corporate Internet Banking, Eximbank',
        company: 'FPT Information System (FIS)',
        location: 'Ho Chi Minh City',
        period: 'Feb 2026 — May 2026',
        type: 'Full-Time',
        summary:
          'Supported the final delivery phase of Eximbank’s Corporate Internet Banking platform, resolving business defects and strengthening application security.',
        highlights: [
          'Supported the final phase of a corporate banking platform: fixed defects assigned by business analysts and delivered small enhancements such as data export.',
          'Resolved security findings returned from the bank’s scan reports, focusing on strict input validation and safe resource handling.',
        ],
        technologies: [
          { name: 'Java', color: '#ED8B00' },
          { name: 'Spring MVC', color: '#6DB33F' },
          { name: 'Angular', color: '#DD0031' },
          { name: 'OWASP Security', color: '#10B981' },
        ],
      },
      {
        id: 'exp-intern',
        role: 'Software Engineer Intern',
        company: 'FPT Information System (FIS)',
        location: 'Ho Chi Minh City',
        period: 'Sep 2025 — Feb 2026',
        type: 'Internship',
        summary:
          'Rotated across 3 enterprise projects under senior mentorship, contributing to Java security remediation and frontend quality improvements.',
        highlights: [
          'Rotated across 3 projects under senior mentorship; assisted with security-scan remediation in large Java codebases.',
          'Assisted in identifying and fixing frontend bugs to improve application stability and user experience.',
          'Fixed UI/UX issues, refined interface components based on project requirements, and collaborated with the QC team to verify bug fixes before handover.',
        ],
        technologies: [
          { name: 'Java', color: '#ED8B00' },
          { name: 'TypeScript', color: '#3178C6' },
          { name: 'Angular', color: '#DD0031' },
          { name: 'GitLab CI/CD', color: '#FC6D26' },
        ],
      },
    ],
  },
  projects: {
    tag: 'PROJECTS',
    title: 'Featured engineering & AI-powered platforms.',
    description:
      'Hands-on solo and team projects combining Spring Boot 3 microservices, real-time WebSocket communication, RAG AI pipelines, and containerized deployment.',
    items: [
      {
        id: 'proj-jurishub',
        title: 'JurisHub — AI-Powered Legal Consultation Platform (Solo)',
        category: 'Full Stack',
        year: 'Sep 2026 — Oct 2026',
        description:
          'A legal-advisory platform featuring a RAG assistant that cites Vietnamese law and answers questions over PDF contracts, paired with a Spring Boot community forum and real-time lawyer chat.',
        contribution:
          'Architected and built end-to-end solo: Spring Boot core APIs, real-time lawyer chat over WebSocket/STOMP, FastAPI + LangChain RAG assistant over Vietnamese legal docs & PDFs, and async AI content moderation via RabbitMQ.',
        accentFrom: '#d4a5c7',
        accentTo: '#6366f1',
        previewLabel: 'RAG LEGAL AI • WEBSOCKET • RABBITMQ',
        previewMetrics: ['Vietnamese Law RAG', 'PDF QA', 'STOMP Chat'],
        tags: [
          { name: 'Angular', color: '#DD0031' },
          { name: 'Spring Boot', color: '#6DB33F' },
          { name: 'FastAPI', color: '#009688' },
          { name: 'LangChain', color: '#38BDF8' },
          { name: 'PostgreSQL', color: '#336791' },
          { name: 'Redis', color: '#DC382D' },
          { name: 'RabbitMQ', color: '#FF6600' },
          { name: 'Docker Compose', color: '#2496ED' },
        ],
        demoUrl: 'https://d1ucl28zrofkx0.cloudfront.net/',
        githubUrl: 'https://github.com/22520187/JurisHub',
      },
      {
        id: 'proj-ridemate',
        title: 'RideMate — Smart Ride-Sharing & Carpooling Platform (Team of 4)',
        category: 'Full Stack',
        year: 'Sep 2025 — Nov 2025',
        description:
          'A smart carpooling application that matches commuters traveling on similar routes, supporting real-time ride tracking, AI route/matching assistance, payments, and in-app communication.',
        contribution:
          'Contributed to backend microservices in Spring Boot 3 with PostgreSQL, real-time tracking and in-app communication flows, alongside integrations with Python (Flask), Supabase, Google Gemini AI, Stripe, and Docker.',
        accentFrom: '#38bdf8',
        accentTo: '#10b981',
        previewLabel: 'CARPOOLING • MICROSERVICE • REAL-TIME',
        previewMetrics: ['Route Matching', 'Live Tracking', 'Stripe + Gemini'],
        tags: [
          { name: 'React Native', color: '#61DAFB' },
          { name: 'Spring Boot 3', color: '#6DB33F' },
          { name: 'PostgreSQL', color: '#336791' },
          { name: 'Python (Flask)', color: '#3776AB' },
          { name: 'Supabase', color: '#3ECF8E' },
          { name: 'Google Gemini AI', color: '#8E75B2' },
          { name: 'Stripe', color: '#635BFF' },
          { name: 'Docker', color: '#2496ED' },
        ],
        githubUrl: 'https://github.com/phihocnguyen/ridemate-server.git',
      },
    ],
  },
  skills: {
    tag: 'SKILLS',
    title: 'Technical stack across backend, messaging & frontend.',
    description:
      'Production-tested technologies across Java/Spring Boot banking services, event streaming, relational/NoSQL databases, Angular micro-frontends, and DevOps. Hover or tap any skill for details.',
    categories: [
      {
        id: 'backend',
        title: 'Backend',
        subtitle: 'Java ecosystem, RESTful APIs & enterprise security',
        skills: [
          {
            id: 'java',
            name: 'Java',
            color: '#ED8B00',
            level: 'Core',
            detail:
              'Primary backend language used across banking services, CASA modules, and large-scale enterprise codebase remediation.',
          },
          {
            id: 'spring-boot',
            name: 'Spring Boot 3',
            color: '#6DB33F',
            level: 'Core',
            detail:
              'Built 14-service banking platforms, microservices, REST APIs, and maker-checker workflows.',
          },
          {
            id: 'spring-mvc-jpa',
            name: 'Spring MVC & Data JPA',
            color: '#5B9A32',
            level: 'Core',
            detail:
              'Clean REST controllers, DTO mapping, transactional service boundaries, and Oracle/PostgreSQL persistence.',
          },
          {
            id: 'spring-security-jwt',
            name: 'Spring Security & ES256 JWT',
            color: '#10B981',
            level: 'Core',
            detail:
              'Implemented ES256 JWT authentication, RBAC authorization, and OWASP security hardening.',
          },
        ],
      },
      {
        id: 'messaging-data',
        title: 'Messaging & Data',
        subtitle: 'Streaming, caching & database performance',
        skills: [
          {
            id: 'kafka',
            name: 'Apache Kafka',
            color: '#9CA3AF',
            level: 'Proficient',
            detail:
              'Event-driven messaging and reliable asynchronous workflow processing across distributed services.',
          },
          {
            id: 'rabbitmq',
            name: 'RabbitMQ & WebSocket',
            color: '#FF6600',
            level: 'Proficient',
            detail:
              'Async AI content moderation queues and real-time lawyer chat over WebSocket/STOMP.',
          },
          {
            id: 'redis',
            name: 'Redis',
            color: '#DC382D',
            level: 'Proficient',
            detail:
              'High-speed caching, session/token state, and low-latency data access.',
          },
          {
            id: 'oracle-postgres',
            name: 'Oracle, PostgreSQL & MongoDB',
            color: '#336791',
            level: 'Core',
            detail:
              'Schema design, SQL tuning, banking CASA tables in Oracle, and PostgreSQL/MongoDB persistence.',
          },
        ],
      },
      {
        id: 'architecture-security',
        title: 'Architecture & Security',
        subtitle: 'Enterprise patterns & fintech compliance',
        skills: [
          {
            id: 'microservices',
            name: 'Microservices & Event-Driven',
            color: '#d4a5c7',
            level: 'Core',
            detail:
              'Layered architecture, API Gateway pattern, and decoupled service communication.',
          },
          {
            id: 'esb-integration',
            name: 'ESB Integration',
            color: '#38BDF8',
            level: 'Proficient',
            detail:
              'Integrated business microservices with core banking via internal ESB, isolating core-specific payloads.',
          },
          {
            id: 'owasp-pii',
            name: 'OWASP & PII Masking',
            color: '#F43F5E',
            level: 'Core',
            detail:
              'Remediated bank security scan findings (input validation, resource handling) and implemented PII log masking.',
          },
          {
            id: 'design-patterns',
            name: 'Design Patterns & DB Design',
            color: '#818CF8',
            level: 'Proficient',
            detail:
              'Applied clean design patterns, maker-checker state machines, and normalized relational modeling.',
          },
        ],
      },
      {
        id: 'frontend-devops',
        title: 'Frontend & DevOps',
        subtitle: 'Micro-frontends, UI systems & CI/CD',
        skills: [
          {
            id: 'angular',
            name: 'Angular & Nx',
            color: '#DD0031',
            level: 'Core',
            detail:
              'Module Federation migration from Liferay/JSP, shared UI library across 11 micro-frontends, and TypeScript SPAs.',
          },
          {
            id: 'react-next',
            name: 'React & Next.js',
            color: '#61DAFB',
            level: 'Proficient',
            detail:
              'Modern TypeScript/JavaScript component development, HTML5/CSS3, Ant Design, and Tailwind CSS.',
          },
          {
            id: 'docker-k8s',
            name: 'Docker & Kubernetes (basic)',
            color: '#2496ED',
            level: 'Proficient',
            detail:
              'Multi-container local & staging stacks with Docker Compose and foundational Kubernetes concepts.',
          },
          {
            id: 'gitlab-agile',
            name: 'GitLab CI/CD, Jira & Figma',
            color: '#FC6D26',
            level: 'Core',
            detail:
              'Agile/Scrum delivery, Git workflows, automated CI/CD pipelines, and Figma design-to-code handoff.',
          },
        ],
      },
    ],
  },
  contact: {
    tag: 'CONTACT',
    title: "Let's build reliable backend & full-stack systems.",
    headline: 'Open to Backend Developer (Java / Spring Boot) & Full Stack Engineer roles.',
    description:
      'I am based in Ho Chi Minh City and ready to contribute to engineering teams building scalable APIs, Fintech/Banking platforms, or modern Angular web applications.',
    email: '22520187@gm.uit.edu.vn',
    phone: '+84 917 475 473',
    location: 'Ho Chi Minh City, VN',
    availability: 'Available for Full-Time • Backend / Full Stack (Java, Spring Boot, Angular)',
    responseTime: 'Phone: +84 917 475 473 • Replies within 24h',
    // Get a free Access Key at https://web3forms.com (enter your Gmail to receive messages directly)
    web3formsAccessKey: '1dd0c974-96d5-4676-b999-4bb921d414bc',
  },
};
