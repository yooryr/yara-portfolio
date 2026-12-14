export type ExperienceItem = {
  organization: string;
  role: string;
  period: string;
  location: string;
  description: string;
  technologies: string[];
  current?: boolean;
};

export const experience: ExperienceItem[] = [
  {
    organization: "Holberton Red Team",
    role: "Red Team Intern",
    period: "Aug 2026 — Present",
    location: "Remote",
    description:
      "Developing practical offensive security skills through penetration testing labs, web vulnerability assessments, CTF challenges, and technical security reporting.",
    technologies: [
      "Penetration Testing",
      "Linux",
      "Nmap",
      "Web Security",
      "CTF",
    ],
    current: true,
  },
  {
    organization: "TELUS Digital",
    role: "Media Search Analyst",
    period: "2026",
    location: "Remote",
    description:
      "Evaluating digital media search results, analyzing query intent, and assessing content relevance against structured quality guidelines.",
    technologies: [
      "Data Evaluation",
      "Search Relevance",
      "Quality Assurance",
    ],
  },
];

export const education: ExperienceItem[] = [
  {
    organization: "Apple Developer Academy",
    role: "AI Foundation Program",
    period: "Jul 2026 — Aug 2026",
    location: "Riyadh, Saudi Arabia",
    description:
      "Completed an intensive AI foundation program combining native iOS development, machine learning, collaborative product development, and Apple's development ecosystem.",
    technologies: [
      "Swift",
      "SwiftUI",
      "Create ML",
      "Machine Learning",
    ],
  },
  {
    organization: "Holberton School × Tuwaiq Academy",
    role: "Foundations of Software Engineering",
    period: "2025 — Jun 2026",
    location: "Riyadh, Saudi Arabia",
    description:
      "Completed a nine-month software engineering program covering programming fundamentals, algorithms, backend development, databases, frontend development, and full-stack application engineering.",
    technologies: [
      "Python",
      "JavaScript",
      "C",
      "SQL",
      "Flask",
      "Flutter",
      "Git",
    ],
  },
  {
    organization: "Saudi Electronic University",
    role: "BSc in Information Technology — Cybersecurity",
    period: "Aug 2021 — May 2025",
    location: "Riyadh, Saudi Arabia",
    description:
      "Completed a bachelor's degree in Information Technology with a specialization in cybersecurity, covering software development, networking, information security, databases, and computer systems.",
    technologies: [
      "Cybersecurity",
      "Networking",
      "Programming",
      "Database Systems",
    ],
  },
];
