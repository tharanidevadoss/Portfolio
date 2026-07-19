import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import {
  BorderStyle,
  Document,
  Packer,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  TextRun,
  VerticalAlign,
  WidthType,
  ShadingType,
  TabStopType,
} from "docx";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outputPath = path.join(__dirname, "../public/Tharani_Resume.docx");

const FONT = "Calibri";
const COLORS = {
  headerBg: "312E81",
  sidebarBg: "1E293B",
  accent: "6366F1",
  accentLight: "C7D2FE",
  white: "FFFFFF",
  sidebarText: "E2E8F0",
  sidebarMuted: "94A3B8",
  ink: "1E293B",
  body: "334155",
  muted: "64748B",
};

const profile = {
  name: "Tharani Devadoss",
  title: "Full Stack Developer",
  experienceYears: "6+",
  email: "tharanidevadoss2012@gmail.com",
  phone: "+91-9629124778",
  location: "India",
  linkedin: "linkedin.com/in/tharanidevadoss",
  github: "github.com/tharanidevadoss",
  education: {
    degree: "B.E. Computer Science & Engineering",
    school: "Coimbatore Institute of Engineering & Technology",
    detail: "CGPA: 8.1",
  },
  summary: [
    "Full Stack Developer with 6+ years of experience in web application development and 1 year in Data Analytics. Expertise in React.js, Node.js, MongoDB, C#, ASP.NET, SQL Server, Python, Power BI, and Advanced Excel.",
    "Experienced in API integration, database design, team leadership, mentoring, and delivering scalable business applications across ERP, payroll, and enterprise domains.",
    "Currently mentoring aspiring developers in Full Stack Development and Data Analytics at Entri Elevate, while continuing hands-on product and client delivery work.",
  ],
};

const skills = [
  { category: "Frontend", items: ["React.js", "JavaScript", "TypeScript", "HTML5", "CSS3", "Bootstrap"] },
  { category: "Backend", items: ["Node.js", "ASP.NET", "C#", "Python", "REST APIs"] },
  { category: "Databases", items: ["MongoDB", "SQL Server"] },
  { category: "Data & Tools", items: ["Power BI", "Advanced Excel", "Git", "Postman", "Jira", "Visual Studio"] },
];

const experience = [
  {
    role: "Senior Mentor Developer",
    company: "Entri Elevate Pvt Ltd",
    period: "Jun 2025 — Present",
    highlights: [
      "Mentored aspiring developers in Full Stack Development and Data Analytics.",
      "Conducted hands-on training in React.js, Node.js, MongoDB, Python, Power BI, SQL, and Excel.",
      "Guided project development and industry best practices.",
    ],
  },
  {
    role: "Senior Software Developer",
    company: "Elevado Softwares Pvt Ltd",
    period: "Jun 2023 — Nov 2025",
    highlights: [
      "Developed and maintained web applications using React.js, Node.js, and MongoDB.",
      "Integrated third-party APIs and improved application performance.",
      "Collaborated with clients and development teams to deliver business solutions.",
    ],
  },
  {
    role: "Team Lead",
    company: "Vestige Technologies Pvt Ltd",
    period: "Feb 2016 — Dec 2017",
    highlights: [
      "Led development of ERP solutions using ASP.NET, C#, and SQL Server.",
      "Managed team activities, project planning, and stakeholder communication.",
    ],
  },
  {
    role: "Junior Software Developer",
    company: "Axon Infosoft Kovai Ltd",
    period: "Jun 2014 — Feb 2016",
    highlights: [
      "Developed ERP and CRM modules using ASP.NET, C#, SQL Server, JavaScript, and jQuery.",
      "Created Crystal Reports and RDLC reports for business operations.",
    ],
  },
];

const projects = [
  {
    title: "WWCS Finance",
    url: "finance.wwcs.in",
    description:
      "Production-grade expense management platform with admin dashboard, REST API, and mobile app — role-based access, approvals, and reporting.",
    tech: ["React", "Node.js", "SQL Server", "React Native"],
  },
  {
    title: "WWCS Reports",
    url: "reports.wwcs.in",
    description:
      "Telecom field reporting system with site assignments, GPS photo capture, approval workflows, and PDF/Excel/Word export.",
    tech: ["React", "Node.js", "SQL Server", "React Native"],
  },
  {
    title: "ATM Management System",
    description:
      "ATM monitoring, security, maintenance, and control platform for operations, alerts, and service workflows.",
    tech: ["ASP.NET", "C#", "SQL Server"],
  },
  {
    title: "Payroll Management System",
    description:
      "Employee records, payroll automation, increments, promotions, and leave management for HR and finance teams.",
    tech: ["ASP.NET", "C#", "Crystal Reports"],
  },
  {
    title: "Acetech ERP",
    description:
      "Enterprise resource planning covering inventory, production, purchasing, QA/QC, dispatch, and invoicing.",
    tech: ["ASP.NET", "C#", "RDLC Reports"],
  },
];

const noBorder = {
  top: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
  bottom: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
  left: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
  right: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" },
};

function run(text, opts = {}) {
  return new TextRun({ text, font: FONT, size: 20, ...opts });
}

function sidebarSection(title, first = false) {
  return new Paragraph({
    spacing: { before: first ? 0 : 220, after: 80 },
    children: [
      run(title.toUpperCase(), {
        bold: true,
        size: 18,
        color: COLORS.accentLight,
        characterSpacing: 40,
      }),
    ],
  });
}

function sidebarLine(label, value) {
  return new Paragraph({
    spacing: { after: 70 },
    children: [
      run(label, { bold: true, size: 17, color: COLORS.sidebarMuted }),
      run(`\n${value}`, { size: 19, color: COLORS.sidebarText }),
    ],
  });
}

function sidebarSkillGroup(category, items) {
  return [
    new Paragraph({
      spacing: { before: 90, after: 40 },
      children: [run(category, { bold: true, size: 19, color: COLORS.white })],
    }),
    ...items.map(
      (item) =>
        new Paragraph({
          spacing: { after: 28 },
          indent: { left: 140 },
          children: [run(`▸  ${item}`, { size: 18, color: COLORS.sidebarText })],
        })
    ),
  ];
}

function mainSection(title, first = false) {
  return new Paragraph({
    spacing: { before: first ? 0 : 200, after: 100 },
    border: {
      bottom: { color: COLORS.accent, size: 8, space: 4, style: BorderStyle.SINGLE },
    },
    children: [
      run(title.toUpperCase(), {
        bold: true,
        size: 22,
        color: COLORS.accent,
        characterSpacing: 30,
      }),
    ],
  });
}

function mainParagraph(text) {
  return new Paragraph({
    spacing: { after: 100, line: 276 },
    children: [run(text, { size: 20, color: COLORS.body })],
  });
}

function mainBullet(text) {
  return new Paragraph({
    spacing: { after: 50, line: 276 },
    indent: { left: 400, hanging: 240 },
    children: [
      run("•  ", { color: COLORS.accent, bold: true, size: 22 }),
      run(text, { size: 20, color: COLORS.body }),
    ],
  });
}

function experienceBlock(job) {
  return [
    new Paragraph({
      spacing: { before: 140, after: 20 },
      tabStops: [{ type: TabStopType.RIGHT, position: 9360 }],
      children: [
        run(job.role, { bold: true, size: 22, color: COLORS.ink }),
        run("\t"),
        run(job.period, { size: 18, color: COLORS.muted, italics: true }),
      ],
    }),
    new Paragraph({
      spacing: { after: 60 },
      children: [run(job.company, { size: 19, color: COLORS.accent, bold: true })],
    }),
    ...job.highlights.map(mainBullet),
  ];
}

function projectBlock(project) {
  const titleLine = project.url ? `${project.title}  ·  ${project.url}` : project.title;

  return [
    new Paragraph({
      spacing: { before: 120, after: 30 },
      children: [run(titleLine, { bold: true, size: 21, color: COLORS.ink })],
    }),
    new Paragraph({
      spacing: { after: 50 },
      children: [
        run(project.tech.join("  ·  "), { size: 17, color: COLORS.muted, italics: true }),
      ],
    }),
    mainBullet(project.description),
  ];
}

const sidebarContent = [
  sidebarSection("Contact", true),
  sidebarLine("Phone", profile.phone),
  sidebarLine("Email", profile.email),
  sidebarLine("Location", profile.location),
  sidebarLine("LinkedIn", profile.linkedin),
  sidebarLine("GitHub", profile.github),
  sidebarSection("Technical Skills"),
  ...skills.flatMap((g) => sidebarSkillGroup(g.category, g.items)),
  sidebarSection("Education"),
  new Paragraph({
    spacing: { after: 40 },
    children: [run(profile.education.degree, { bold: true, size: 19, color: COLORS.white })],
  }),
  new Paragraph({
    spacing: { after: 40 },
    children: [run(profile.education.school, { size: 18, color: COLORS.sidebarText })],
  }),
  new Paragraph({
    children: [run(profile.education.detail, { size: 18, color: COLORS.sidebarMuted })],
  }),
];

const mainContent = [
  mainSection("Professional Summary", true),
  ...profile.summary.map(mainParagraph),
  mainSection("Professional Experience"),
  ...experience.flatMap(experienceBlock),
  mainSection("Key Projects"),
  ...projects.flatMap(projectBlock),
];

const headerTable = new Table({
  width: { size: 100, type: WidthType.PERCENTAGE },
  rows: [
    new TableRow({
      children: [
        new TableCell({
          shading: { fill: COLORS.headerBg, type: ShadingType.CLEAR },
          borders: noBorder,
          margins: { top: 300, bottom: 300, left: 380, right: 380 },
          children: [
            new Paragraph({
              spacing: { after: 60 },
              children: [
                run(profile.name.toUpperCase(), {
                  bold: true,
                  size: 44,
                  color: COLORS.white,
                  characterSpacing: 60,
                }),
              ],
            }),
            new Paragraph({
              spacing: { after: 80 },
              children: [
                run(profile.title, { size: 24, color: COLORS.accentLight, bold: true }),
                run(`   ·   ${profile.experienceYears} Years Experience`, {
                  size: 20,
                  color: COLORS.sidebarMuted,
                }),
              ],
            }),
            new Paragraph({
              children: [
                run(
                  "React.js  ·  Node.js  ·  MongoDB  ·  .NET  ·  Power BI  ·  Python  ·  SQL Server",
                  { size: 18, color: COLORS.sidebarText }
                ),
              ],
            }),
          ],
        }),
      ],
    }),
  ],
});

const bodyTable = new Table({
  width: { size: 100, type: WidthType.PERCENTAGE },
  rows: [
    new TableRow({
      children: [
        new TableCell({
          width: { size: 31, type: WidthType.PERCENTAGE },
          shading: { fill: COLORS.sidebarBg, type: ShadingType.CLEAR },
          borders: noBorder,
          margins: { top: 300, bottom: 300, left: 320, right: 260 },
          verticalAlign: VerticalAlign.TOP,
          children: sidebarContent,
        }),
        new TableCell({
          width: { size: 69, type: WidthType.PERCENTAGE },
          borders: noBorder,
          margins: { top: 300, bottom: 300, left: 380, right: 320 },
          verticalAlign: VerticalAlign.TOP,
          children: mainContent,
        }),
      ],
    }),
  ],
});

const doc = new Document({
  sections: [
    {
      properties: {
        page: {
          margin: { top: 360, right: 400, bottom: 360, left: 400 },
        },
      },
      children: [headerTable, bodyTable],
    },
  ],
});

const buffer = await Packer.toBuffer(doc);
fs.writeFileSync(outputPath, buffer);
console.log(`Professional resume written to ${outputPath}`);
