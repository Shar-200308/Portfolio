export const PROFILE = {
  name: "Sharan M",
  role: "Software Engineer",
  tagline: "Full-Stack Web & AI Systems",
  location: "Chennai, India",
  availability: "Available for Software Engineer roles",
  email: "sharan3008murali@gmail.com",
  phone: "+91 8015107432",
  phoneHref: "tel:+918015107432",
  linkedin: "https://www.linkedin.com/in/sharan-m-30b5492a4/",
  linkedinLabel: "linkedin.com/in/sharan-m-30b5492a4",
  github: "https://github.com/Shar-200308",
  githubLabel: "github.com/Shar-200308",
  photo: "/Sharan M.jpeg",
  resumePdf: "/Sharan M Resume.pdf",
  summary:
    "Dedicated Software Engineer with practical experience designing and developing scalable full-stack web applications, RESTful APIs, and AI-enabled software solutions using Python, JavaScript, Java, React.js, Node.js, and Django. Skilled in relational and NoSQL database management with MySQL and MongoDB, modular software architecture, and agile SDLC execution.",
  shortBio:
    "Dedicated Software Engineer designing scalable full-stack web applications, RESTful APIs, and AI-enabled software using Python, React.js, Django, and Node.js.",
};

export const HIGHLIGHTS = [
  { value: "2", label: "Flagship Live Apps", detail: "WALFO & ZENBOT" },
  { value: "M.C.A.", label: "Sathyabama '26", detail: "Computer Applications" },
  { value: "1", label: "Industry Internship", detail: "SOFZENIX · Agile SDLC" },
  { value: "6", label: "Certifications", detail: "NPTEL & Udemy" },
];

export const EXPERIENCE = [
  {
    role: "Full-Stack Python Intern",
    company: "SOFZENIX",
    period: "Oct 2025 – Jan 2026",
    type: "Internship",
    bullets: [
      "Developed Python-based web applications and RESTful APIs within a professional agile development workflow.",
      "Executed daily sprint deliverables, including routine system bug fixes, codebase maintenance, and targeted feature enhancements.",
      "Demonstrated agile adaptability and team problem-solving across the entire software development life cycle (SDLC).",
    ],
    tags: ["Python", "REST APIs", "Agile", "SDLC"],
  },
];

export const EDUCATION = [
  {
    degree: "M.C.A. – Computer Applications",
    institution: "Sathyabama Institute of Science and Technology",
    period: "2024 – 2026",
    status: "Completed",
  },
  {
    degree: "B.Sc. – Computer Science",
    institution: "Ramakrishna Mission Vivekananda College",
    period: "2021 – 2024",
    status: "Completed",
  },
];

export const PILLARS = [
  {
    index: "01",
    title: "Full-Stack Engineering",
    description:
      "Designing responsive React.js interfaces paired with modular Django, Node.js, and RESTful API architectures.",
  },
  {
    index: "02",
    title: "Data & Persistence",
    description:
      "Modeling reliable relational and NoSQL schemas across MySQL, MongoDB, SQLite, and Firebase.",
  },
  {
    index: "03",
    title: "Applied AI Systems",
    description:
      "Building practical LLM, RAG, and NLP workflows for document intelligence and conversational assistants.",
  },
];

export const SKILL_GROUPS = [
  {
    id: "languages",
    index: "01",
    title: "Programming Languages",
    description: "Core languages for web systems, backend services, and algorithmic problem solving.",
    items: [
      { name: "Python", icon: "devicon-python-plain colored", level: "Primary" },
      { name: "JavaScript", icon: "devicon-javascript-plain colored", level: "Primary" },
      { name: "Java", icon: "devicon-java-plain colored", level: "Core OOP" },
    ],
  },
  {
    id: "backend",
    index: "02",
    title: "Back-End & APIs",
    description: "Scalable server architecture, clean API design, and modular business logic.",
    items: [
      { name: "Django", icon: "devicon-django-plain", level: "Framework" },
      { name: "Node.js", icon: "devicon-nodejs-plain colored", level: "Runtime" },
      { name: "REST APIs", icon: "devicon-fastapi-plain colored", level: "Architecture" },
    ],
  },
  {
    id: "frontend",
    index: "03",
    title: "Front-End",
    description: "Responsive, accessible single-page interfaces with crisp editorial craft.",
    items: [
      { name: "React.js", icon: "devicon-react-original colored", level: "UI Library" },
      { name: "JavaScript", icon: "devicon-javascript-plain colored", level: "ES6+" },
      { name: "HTML5", icon: "devicon-html5-plain colored", level: "Semantic" },
      { name: "CSS3", icon: "devicon-css3-plain colored", level: "Layout" },
    ],
  },
  {
    id: "databases",
    index: "04",
    title: "Databases & Tools",
    description: "Relational and NoSQL stores, cloud authentication, and collaborative Git workflows.",
    items: [
      { name: "MySQL", icon: "devicon-mysql-plain colored", level: "Relational" },
      { name: "MongoDB", icon: "devicon-mongodb-plain colored", level: "NoSQL" },
      { name: "Firebase", icon: "devicon-firebase-plain colored", level: "Auth / Cloud" },
      { name: "Git", icon: "devicon-git-plain colored", level: "VCS" },
      { name: "GitHub", icon: "devicon-github-original", level: "Collab" },
    ],
  },
  {
    id: "ai",
    index: "05",
    title: "AI Technologies",
    description: "Applied generative AI pipelines for resume parsing, scoring, and grounded Q&A.",
    items: [
      { name: "LLM", icon: null, badgeText: "LLM", level: "Large Language Models" },
      { name: "RAG", icon: null, badgeText: "RAG", level: "Retrieval-Augmented Gen" },
      { name: "NLP", icon: null, badgeText: "NLP", level: "Language Processing" },
    ],
  },
];

export const PROJECTS = [
  {
    id: "walfo",
    number: "01",
    title: "WALFO",
    subtitle: "Student Document Management Website",
    category: "Full-Stack",
    filterTags: ["All", "Full-Stack", "Python / Django"],
    status: "Live Production",
    featured: true,
    summary:
      "Full-stack document management web application for securely storing, validating, and accessing student academic records including marksheets and degree certificates.",
    highlights: [
      "Engineered a full-stack document management web application with Django and MySQL for securely storing, validating, and accessing student records, including marksheets and degree certificates.",
      "Designed intuitive, fully responsive front-end layouts and modular back-end workflows to ensure cross-device compatibility and clean software architecture.",
      "Collaborated in developing reusable components to improve system performance, maintainability, and user accessibility.",
    ],
    technologies: ["Python", "Django", "MySQL", "REST API", "Responsive UI"],
    liveDemo: "https://walfo-app.netlify.app/",
    liveLabel: "walfo-app.netlify.app",
    github: "https://github.com/Mariyajebastin/Walfo-F",
  },
  {
    id: "zenbot",
    number: "02",
    title: "ZENBOT",
    subtitle: "Chatbot with Resume Matching Skills",
    category: "AI & Full-Stack",
    filterTags: ["All", "Full-Stack", "Python / Django", "AI / RAG"],
    status: "Live Production",
    featured: true,
    summary:
      "Intelligent recruitment automation and resume-matching assistant connecting job seekers and recruiters with role-based access, ATS-style scoring, and RAG-powered career guidance.",
    highlights: [
      "Developed secure user authentication and role-based access control for job seekers and recruiters using Python and Firebase.",
      "Built back-end resume parsing and role-match analysis pipelines in Python to score and benchmark candidate profiles against specific job requirements.",
      "Implemented a RAG-based conversational assistant delivering interactive resume optimization guidance and structured query responses.",
    ],
    technologies: ["Python", "RAG", "NLP", "LLM", "Firebase", "Django", "REST API"],
    liveDemo: "https://zenbot-ai-assistant.onrender.com/",
    liveLabel: "zenbot-ai-assistant.onrender.com",
    github: "https://github.com/Shar-200308/Zenbot-Ai-Assistant",
  },
];

export const CERTIFICATIONS = [
  {
    id: 1,
    title: "Python for Data Science",
    provider: "NPTEL",
    year: "2025",
    link: "/certifications/Python for Data Science.pdf",
    onResume: true,
  },
  {
    id: 2,
    title: "JavaScript",
    provider: "Udemy",
    year: "2026",
    link: "/certifications/JavaScript.pdf",
    onResume: true,
  },
  {
    id: 3,
    title: "MongoDB",
    provider: "Udemy",
    year: "2026",
    link: "/certifications/Mongodb.pdf",
    onResume: true,
  },
  {
    id: 4,
    title: "Git & GitHub",
    provider: "Udemy",
    year: "2026",
    link: "/certifications/Git.pdf",
    onResume: true,
  },
  {
    id: 5,
    title: "Core Java",
    provider: "Udemy",
    year: "2026",
    link: "/certifications/core java.pdf",
    onResume: false,
  },
  {
    id: 6,
    title: "Machine Learning",
    provider: "Udemy",
    year: "2026",
    link: "/certifications/Machine Learning.pdf",
    onResume: false,
  },
];
