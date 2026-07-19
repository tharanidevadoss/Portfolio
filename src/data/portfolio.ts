export const profile = {
  name: "Tharani Devadoss",
  title: "Full Stack Developer",
  experienceYears: "3+",
  tagline:
    "Full Stack Developer with expertise in React.js, Node.js, MongoDB, .NET, Power BI, and Python — building scalable web applications and data-driven solutions.",
  email: "tharanidevadoss2012@gmail.com",
  phone: "+91-9629124778",
  location: "India",
  github: "https://github.com/tharanidevadoss",
  linkedin: "https://www.linkedin.com/in/tharaniragav/",
  photoUrl: "/profile.jpg",
  resumeUrl: "/Tharani_Resume.docx",
  resumeFileName: "Tharani_Devadoss_Resume.docx",
  education: "B.E. Computer Science & Engineering — Coimbatore Institute of Engineering & Technology (CGPA: 8.1)",
  about: [
    "Full-Stack Developer with 3+ years across MERN applications, ASP.NET ERP/CRM systems, and technical mentoring.",
    "Develops TypeScript, React.js, Node.js,MongoDB and SQL platforms for telecom field reporting and finance workflows with JWT/RBAC, approvals, notifications, and document exports.",
    "Earlier work includes frontend ownership in a four-member team, ERP leadership, and mentoring concurrent development and analytics cohorts.",
  ],
};

export const skills = [
  {
    category: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "C#", "Python", "SQL", "HTML5","CSS3"],
  },
  {
    category: "Front End",
    items: ["React.js", "React Hooks", "Redux", "Context API", "React Query", "Tailwind CSS", "Bootstrap"],
  },
  {
    category: "Backend & APIs",
    items: ["Node.js", "Express.js", "REST APIs", "Webhooks", "WebSockets", "Microservices", "ASP.NET"],
  },
   {
    category: "Databases",
    items: ["MongoDB", "SQL Server", "MySQL", "relational schema design"],
  },
   {
    category: "Analytics & Reporting",
    items: ["Power BI", "Power Query", "DAX", "Advanced Excel", "Crystal Reports", "RDLC", "PDF/Excel/Word generation"],
  },
   {
    category: "AI & Engineering Tools",
    items: ["Gemini API integration", "TensorFlow", "Dialogflow", "Web Speech API", "RapidMiner", "Git", "VS Code", "Cursor"],
  },
];

export const projects = [
  {
    title: "WWCS Finance",
    description:
      "Production-grade expense management platform for Worldwide Communications — admin dashboard, REST API, and mobile app for field engineers with role-based access, approvals, and reporting.",
    tech: ["React", "Node.js", "Express", "SQL Server", "TypeScript","TailwindCSS"],
    liveUrl: "https://finance.wwcs.in",
    repoUrl: "",
    featured: true,
  },
  
  {
    title: "ATM Management System",
    description:
      "ATM monitoring, security, maintenance, and control platform for managing operations, alerts, and service workflows.",
    tech: ["React.js", "Node.js", "MongoDB", "TailwindCSS"],
    liveUrl: "",
    repoUrl: "",
    featured: true,
  },
  {
    title: "Payroll Management System",
    description:
      "Employee records, payroll automation, increments, promotions, and leave management system for HR and finance teams.",
    tech: ["ASP.NET", "C#", "SQL Server", "Crystal Reports"],
    liveUrl: "",
    repoUrl: "",
    featured: true,
  },
  {
    title: "Acetech ERP",
    description:
      "Enterprise resource planning solution covering inventory, production, purchasing, QA/QC, dispatch, and invoicing.",
    tech: ["ASP.NET", "C#", "SQL Server", "RDLC Reports"],
    liveUrl: "",
    repoUrl: "",
    featured: true,
  },
];

export const experience = [
  {
    role: "Freelance Technical Mentor ",
    company: "Entri Elevate",
    period: "Jun 2025 — Present",
    highlights: [
      "Mentor more than two concurrent software development and data analytics cohorts, tailoring sessions to each syllabus and learner level.",
      "Teach MERN application development and deployment, along with Gemini API integration, TensorFlow, Dialogflow, Web Speech API, and RapidMiner.",
      "Review weekly assignments and mini-projects, provide code-level debugging feedback, and assess progress through mock interviews and job-readiness evaluations.",
      "Work with the engineering team to improve post-training assessments and support projects covering frontend, backend, database integration, and deployment."
    ],
  },
  {
    role: "Contract Software Engineer ",
    company: "World Wide Communicationss",
    period: "Jun 2025 — Present",
    highlights: [
      "Build TypeScript, React.js, Node.js, Tailwind CSS, and SQL applications with JWT/RBAC for field engineers, vendors, site managers, and finance users.",
      "Implemented a telecom field reporting and survey platform with site assignments, template-based reports, approval workflows, email notifications, and PDF/Excel/Word exports.",
      "Delivered a finance management application for workflow tracking, approvals, and reporting; rebuilt the React.js marketing site; deployed both applications on a Linux server using AWS."
    ],
  },
  {
    role: "Senior Software Developer",
    company: "Elevado Softwares Pvt Ltd",
    period: "Jun 2023 — Nov 2025",
    highlights: [
      "Owned frontend implementation for an enterprise web application within a four-member engineering team.",
      "Performed product upgrades and code maintenance for existing client applications, addressing scalability issues identified during delivery.",
      "Facilitated daily stand-ups and feature prioritization, and corrected three code inefficiencies affecting application responsiveness.",
      "Worked with clients and backend engineers to define feature scope, resolve implementation dependencies, and complete planned releases."
    ],
  },
  {
    role: "Team Lead",
    company: "Vestige Technologies Pvt Ltd",
    period: "Feb 2016 — Dec 2017",
    highlights: [
      "Led ERP module development using ASP.NET, C#, and SQL Server; designed application workflows, database schemas, and operational reports.",
      "Allocated tasks, conducted daily scrums, reviewed technical implementation, and communicated delivery status to stakeholders.",
    ],
  },
  {
    role: "Junior Software Developer",
    company: "Axon Infosoft Kovai Ltd",
    period: "Jun 2014 — Feb 2016",
    highlights: [
      "Developed ERP and CRM modules using ASP.NET, C#, SQL Server, JavaScript, and jQuery.",
      "Gathered module requirements, maintained source code and databases, fixed application issues, and produced Crystal Reports and RDLC reports.",
    ],
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];
