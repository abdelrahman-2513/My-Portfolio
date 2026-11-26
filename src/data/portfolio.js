export const profile = {
  name: "Abdelrahman Hassan",
  title: "Senior Full Stack Developer",
  tagline:
    "I design and ship production systems — from NestJS microservices and React apps to CI/CD pipelines that keep teams moving.",
  email: "abdelrahman.developer.ramadan@gmail.com",
  phone: "+20-1145936776",
  location: "Cairo, Egypt · Remote-friendly",
  cv: "/Abdelrahman-Hassan.pdf",
  photo: "/profile.jpg",
  socials: {
    github: "https://github.com/abdelrahman-2513",
    linkedin: "https://www.linkedin.com/in/abdelrahman-hassan-9a3366273/",
  },
};

export const about = {
  lead:
    "Senior fullstack engineer focused on scalable backends, polished product UIs, and reliable delivery pipelines.",
  body: [
    "I build end-to-end products with NestJS, Node.js, React, and React Native — from authentication and microservices to admin panels and guest-facing experiences.",
    "Beyond features, I own how software ships: Dockerized services, GitHub Actions / Azure DevOps pipelines, and environments that stay predictable from staging to production.",
    "As a freelancer I’ve delivered client platforms across construction, healthcare, travel, and jobs — pairing clean architecture with interfaces people actually enjoy using.",
  ],
  highlights: [
    { label: "Years shipping", value: "3+" },
    { label: "Production apps", value: "10+" },
    { label: "Stack focus", value: "MERN · Nest" },
    { label: "Delivery", value: "CI/CD · Cloud" },
  ],
};

export const experience = [
  {
    id: "environ",
    role: "Full Stack Developer",
    company: "Environ Adapt",
    period: "Feb 2026 – Present",
    type: "Full-time",
    points: [
      "Building a recycling-content auditing platform for major clients including Juhayna and Coca-Cola with NestJS and React.",
      "Designing scalable REST APIs, auth flows, and complex business workflows for audit and data management.",
      "Developing the Adapt platform for the Ministry of Environment — backend services and domain logic in NestJS.",
      "Introducing practical CI/CD and deployment practices so features move safely from development to production.",
    ],
    tags: ["NestJS", "React", "REST APIs", "CI/CD", "PostgreSQL"],
  },
  {
    id: "blockgemini",
    role: "Full Stack Developer",
    company: "Block Gemini",
    period: "Jun 2025 – Feb 2026",
    type: "Full-time · On-site",
    points: [
      "Owned development on Hive Charge — a microservices EV charging platform used in Dubai.",
      "Built NestJS services and React / React Native clients with React Query and Zustand.",
      "Implemented a custom auth portal for secure service-to-service communication across the mesh.",
      "Shipped distributed REST APIs with a focus on modular architecture and production reliability.",
    ],
    tags: ["NestJS", "Microservices", "React", "React Native", "Auth"],
  },
  {
    id: "ibnsina",
    role: "Software Engineer",
    company: "Ibnsina Pharma",
    period: "Oct 2024 – Jun 2025",
    type: "Full-time · On-site",
    points: [
      "Enhanced ERP experiences with React and Node.js for pharmacy operations.",
      "Built NestJS services for the Patient Support Program (PSP).",
      "Contributed to the CAD advertising platform using a NestJS microservices architecture.",
    ],
    tags: ["NestJS", "React", "Microservices", "PostgreSQL", "MySQL"],
  },
  {
    id: "zas",
    role: "Software Engineer",
    company: "Zas Aviation Services",
    period: "Jul 2023 – Dec 2024",
    type: "Full-time · On-site",
    points: [
      "Developed and maintained a MERN ERP powering core aviation business operations.",
      "Built realtime NestJS chat services and reusable React components for daily workflows.",
      "Designed and integrated REST APIs between frontend applications and backend services.",
    ],
    tags: ["MERN", "NestJS", "Socket.io", "MySQL"],
  },
];

export const projects = [
  {
    id: "ejaz",
    name: "Ejaz Technical Services",
    type: "Freelance · Live",
    url: "https://ejaz.ae",
    featured: true,
    description:
      "Full-stack platform for a Dubai technical services company — public guest site plus an admin panel to monitor projects, employees, and careers.",
    points: [
      "Next.js guest experience optimized for SEO and fast SSR.",
      "NestJS monolith for mailing, careers, auth, and business logic.",
      "React admin panel for careers, projects, and employee management.",
    ],
    tags: ["Next.js", "React", "TypeScript", "NestJS", "Auth", "Mailing"],
  },
  {
    id: "tilehealth",
    name: "Tile Health",
    type: "Freelance · Healthcare",
    url: "https://tilehealthcare.com/",
    featured: true,
    description:
      "Freelance engagement on a healthcare product that automates chronic care management and practice workflows — helping clinics enroll patients, run check-ins, and stay compliant.",
    points: [
      "Full-stack feature delivery across product workflows and admin tooling.",
      "Reliable APIs and UI flows tailored to clinical operations.",
      "Collaboration with a distributed US/Egypt product team.",
    ],
    tags: ["React", "Node.js", "NestJS", "Healthcare", "APIs"],
  },
  {
    id: "greenhouse",
    name: "Greenhouse Automation",
    type: "Personal · IoT",
    url: "https://github.com/abdelrahman-2513/GreenhouseClient",
    github: "https://github.com/abdelrahman-2513/GreenhouseServer",
    featured: true,
    description:
      "Realtime IoT system that monitors temperature, humidity, CO₂, and soil moisture — with MQTT streaming and AI-assisted climate control.",
    points: [
      "MQTT pipeline between sensors and NestJS backend.",
      "Redis queues for high-volume sensor ingestion.",
      "React dashboard for live monitoring and automation insights.",
    ],
    tags: ["React", "TypeScript", "NestJS", "MQTT", "Redis"],
  },
  {
    id: "allroyal",
    name: "All Royal Egypt",
    type: "Freelance · Travel",
    featured: false,
    description:
      "Frontend rebuild of a tour reservation platform — modern responsive UI from Figma, plus localization and stronger Supabase flows.",
    points: [
      "Refactored and rebranded the React frontend.",
      "Added i18next support for Spanish and Polish.",
      "Improved Supabase queries and authentication flows.",
    ],
    tags: ["React", "Supabase", "i18next", "TypeScript", "Figma"],
  },
  {
    id: "jobportal",
    name: "Job Portal",
    type: "Freelance",
    featured: false,
    description:
      "MERN job listing platform with CV uploads, applications, shortlisting, and admin control over postings.",
    tags: ["React", "Express", "MongoDB"],
  },
  {
    id: "gdrive",
    name: "Cloud Drive Clone",
    type: "Personal",
    url: "https://google-drive-clone-tau.vercel.app/",
    featured: false,
    description:
      "Firebase-powered cloud storage web app for uploading, organizing, and managing files in realtime.",
    tags: ["React", "React Query", "Firebase"],
  },
  {
    id: "social",
    name: "Social Media App",
    type: "Personal",
    github: "https://github.com/abdelrahman-2513/Social-media-app-S",
    featured: false,
    description:
      "Full social platform with posts, comments, likes, and notifications — NestJS and PostgreSQL on the backend.",
    tags: ["React", "NestJS", "PostgreSQL"],
  },
];

export const skills = [
  {
    title: "Languages",
    items: ["JavaScript", "TypeScript", "C/C++", "Java"],
  },
  {
    title: "Frontend",
    items: [
      "React",
      "React Native",
      "Next.js",
      "Redux",
      "React Query",
      "Zustand",
      "Styled Components",
    ],
  },
  {
    title: "Backend",
    items: [
      "Node.js",
      "NestJS",
      "Express",
      "REST APIs",
      "JWT Auth",
      "WebSockets",
      "MQTT",
      "RabbitMQ",
    ],
  },
  {
    title: "Data & Cloud",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Firebase",
      "Supabase",
      "AWS",
      "DynamoDB",
    ],
  },
  {
    title: "DevOps & Delivery",
    items: [
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "GitLab CI",
      "Azure DevOps",
      "CI/CD Pipelines",
      "AWS Lambda",
    ],
  },
  {
    title: "Practices",
    items: [
      "Microservices",
      "SOLID",
      "Agile",
      "API Design",
      "TypeORM",
      "Mongoose",
      "Sequelize",
    ],
  },
];

export const testimonials = [
  {
    id: 1,
    name: "mohammeddawo278",
    source: "Fiverr",
    stars: 5,
    text: "The work was delivered on time, with great attention to detail, and the website turned out exactly as requested. Communication was smooth throughout, and any adjustments needed were handled quickly.",
  },
  {
    id: 2,
    name: "mohammeddawo278",
    source: "Fiverr",
    stars: 5,
    text: "I highly recommend working with him if you want your tasks completed quickly and with precision. Strong expertise in web development, prompt responses, and a professional approach.",
  },
  {
    id: 3,
    name: "tir_tha",
    source: "Fiverr",
    stars: 4.8,
    text: "He is very friendly and tries to understand the need. I would recommend the seller. Hope he continues the good work. Thank you for the support.",
  },
  {
    id: 4,
    name: "Upwork Client",
    source: "Upwork",
    stars: 5,
    text: "Working with Abdelrahman was a nice experience! He was professional, communicative, and went above and beyond to deliver exceptional results.",
  },
  {
    id: 5,
    name: "jfk3_3",
    source: "Fiverr",
    stars: 4.3,
    text: "I'm pleased to recommend this provider. Thank you!",
  },
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "feedback", label: "Feedback" },
  { id: "contact", label: "Contact" },
];
