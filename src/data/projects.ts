export type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  year: string;
  color: string;
  textColor: string;
  image: string;
  status: string;
};

export const projects: Project[] = [
  {
    id: "loven",
    title: "LOVEN",
    category: "Full-Stack Development",
    description:
      "A mobile art marketplace connecting independent artists with buyers through a seamless digital shopping experience.",
    technologies: [
      "Flutter",
      "Flask",
      "PostgreSQL",
      "Firebase",
      "REST API",
    ],
    year: "2026",
    color: "#E5E0EF",
textColor: "#39304C",
    image: "/images/projects/loven.webp",
    status: "Completed",
  },
  {
    id: "leen",
    title: "LEEN",
    category: "iOS & Machine Learning",
    description:
      "An AI-assisted speech practice application designed to support children who stutter through interactive exercises and gamification.",
    technologies: [
      "SwiftUI",
      "Create ML",
      "Machine Learning",
    ],
    year: "2026",
    color: "#DFE2F7",
textColor: "#512A70",
image: "/images/projects/leen/map.webp",
    status: "Completed",
  },
  {
    id: "chiqly",
    title: "Chiqly",
    category: "Intelligent Fashion Technology",
    description:
  "A conversational fashion discovery platform designed to personalize shopping across retailers through an intelligent stylist, tailored recommendations, and bilingual experiences.",
    technologies: [
      "Flutter",
      "Dart",
      "Recommendation Systems",
    ],
    year: "2026",
    color: "#EDE6F4",
textColor: "#754C8B",
image: "/images/projects/chiqly/recommendations.webp",
    status: "In Development",
  },
  {
    id: "bitto",
    title: "Bitto",
    category: "Backend Engineering",
    description:
  "A social gaming platform for discovering games, tracking personal gaming journeys, sharing reviews, and connecting with other players.",
    technologies: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "PostgreSQL",
      "Supabase",
      "IGDB API",
    ],
    year: "2026",
    color: "#17191B",
textColor: "#CBF65A",
image: "/images/projects/bitto/explore.webp",
    status: "Personal Project",
  },
  {
    id: "fridgemind",
    title: "FridgeMind AI",
    category: "Full-Stack Development",
    description:
      "A smart food inventory application designed to simplify household food management and support more sustainable consumption.",
    technologies: [
      "Flutter",
      "FastAPI",
      "PostgreSQL",
      "Docker",
    ],
    year: "2026",
    color: "#DDE5CF",
    textColor: "#435339",
    image: "/images/projects/fridgemind.webp",
    status: "Personal Project",
  },
  {
    id: "blood-link",
    title: "Blood Link",
    category: "Healthcare Technology",
    description:
      "A blood donation management platform connecting donors, hospitals, and blood banks through a centralized digital system.",
    technologies: [
      "Node.js",
      "Express.js",
      "MySQL",
      "JavaScript",
    ],
    year: "2025",
    color: "#F5E5E1",
textColor: "#B83C2E",
    image: "/images/projects/blood-link.webp",
    status: "University Capstone",
  },
];
