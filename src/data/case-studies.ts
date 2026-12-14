export type CaseStudy = {
  role: string;
  type: string;
  overview: string;
  challenge: string;
  approach: string;
  contributions: string[];
  features: string[];
  architecture: string;
  github?: string;
  screenshots?: {
  src: string;
  caption: string;
}[];
};

export const caseStudies: Record<string, CaseStudy> = {
  loven: {
    role: "Frontend Developer & API Integration",
    type: "Team Capstone — Holberton School",
    overview:
      "LOVEN is a mobile art marketplace designed to connect independent artists with customers through a centralized platform for discovering, purchasing, and managing artwork.",
    challenge:
      "Creating a cohesive marketplace experience while supporting different user roles, secure authentication, payments, and artwork management.",
    approach:
      "Our team developed a Flutter mobile application connected to a Flask REST API and PostgreSQL database, integrating external services for storage, notifications, and payments.",
    contributions: [
      "Developed authentication and account management interfaces.",
      "Integrated frontend screens with REST API endpoints.",
      "Implemented cart and order management flows.",
      "Contributed to administrative interfaces and settings.",
      "Participated in technical demonstrations and team collaboration.",
    ],
    features: [
      "Authentication and role-based access",
      "Artist verification",
      "Artwork management",
      "Shopping cart and checkout",
      "Order tracking",
      "Administrative dashboard",
      "Push notifications",
    ],
    architecture:
      "Flutter / BLoC / GoRouter → Flask REST API → PostgreSQL, with Firebase and Moyasar integrations.",
      screenshots: [
  {
    src: "/images/projects/loven/onboarding.webp",
    caption: "01 — User onboarding",
  },
  {
    src: "/images/projects/loven/discovery.webp",
    caption: "02 — Artwork discovery",
  },
  {
    src: "/images/projects/loven/favorites.webp",
    caption: "03 — Personal collection",
  },
  {
    src: "/images/projects/loven/cart.webp",
    caption: "04 — Shopping cart and checkout",
  },
],
  },

  leen: {
    role: "iOS Developer & Machine Learning Contributor",
    type: "Apple Developer Academy — AI Foundation",
    overview:
      "LEEN is an AI-assisted speech practice application designed for children aged 6–12 who stutter, combining interactive exercises with a supportive, gamified experience.",
    challenge:
      "Making speech practice approachable and engaging for children while exploring machine learning for speech recognition and classification.",
    approach:
      "Our team combined native iOS development with machine learning experiments using speech datasets and Apple's Create ML framework.",
    contributions: [
      "Developed SwiftUI application screens.",
      "Implemented breathing and speech practice exercises.",
      "Built interactive map and progression features.",
      "Developed avatar, inventory, and reward systems.",
      "Contributed to dataset preparation and model training.",
      "Managed GitHub repository setup and collaboration.",
    ],
    features: [
      "Speech practice exercises",
      "Guided breathing activities",
      "Interactive progression map",
      "Avatar customization",
      "Rewards and badges",
      "Experimental speech classification",
    ],
    architecture:
      "SwiftUI → Application logic → Create ML / Core ML speech classification experiments.",

      screenshots: [
  {
    src: "/images/projects/leen/title.webp",
    caption: "01 — Welcome to LEEN",
  },
  {
    src: "/images/projects/leen/map.webp",
    caption: "02 — Interactive adventure map",
  },
  {
    src: "/images/projects/leen/breathing.webp",
    caption: "03 — Guided breathing exercise",
  },
  {
    src: "/images/projects/leen/practice.webp",
    caption: "04 — Interactive speech practice",
  },
  {
    src: "/images/projects/leen/rewards.webp",
    caption: "05 — Recipe completion",
  },
  {
    src: "/images/projects/leen/avatar.webp",
    caption: "06 — Character customization and progress",
  },
],
  },

  chiqly: {
    role: "Product Development & Software Engineering",
    type: "Startup — In Development",
    overview:
      "Chiqly is an intelligent fashion discovery and personal styling platform designed to help users find outfits aligned with their preferences, lifestyle, and budget.",
    challenge:
      "Reducing the overwhelming number of fashion choices by creating a more personalized and contextual shopping experience.",
    approach:
      "Developing a modular Flutter application with structured style profiles, product services, and recommendation logic.",
    contributions: [
      "Established the Flutter application structure.",
      "Developed reusable product interface components.",
      "Implemented personal styling service logic.",
      "Worked on preference-based product filtering.",
      "Contributed to product strategy and feature planning.",
    ],
    features: [
      "Personal style profiles",
      "Product discovery",
      "Budget-based filtering",
      "Occasion-based recommendations",
      "Modest fashion preferences",
    ],
    architecture:
      "Flutter UI → Stylist Service → Profile and Product Services → Recommendation Logic.",

screenshots: [
  {
    src: "/images/projects/chiqly/stylist.webp",
    caption: "01 — Conversational personal stylist",
  },
  {
    src: "/images/projects/chiqly/recommendations.webp",
    caption: "02 — Personalized product recommendations",
  },
  {
    src: "/images/projects/chiqly/refine.webp",
    caption: "03 — Contextual conversation refinement",
  },
  {
    src: "/images/projects/chiqly/saved.webp",
    caption: "04 — Personal wishlist",
  },
  {
    src: "/images/projects/chiqly/alerts.webp",
    caption: "05 — Simulated price-drop alerts",
  },
  {
    src: "/images/projects/chiqly/profile.webp",
    caption: "06 — Personalized style profile",
  },
  {
    src: "/images/projects/chiqly/arabic.webp",
    caption: "07 — Arabic and right-to-left localization",
  },
],
  },

  bitto: {
    role: "Independent Backend Developer",
    type: "Personal Project",
    overview:
      "Bitto is a backend application for video game discovery, providing structured access to game information through an external gaming database.",
    challenge:
      "Integrating external game metadata into a maintainable backend while designing consistent API responses and database models.",
    approach:
      "Built a Python backend using FastAPI, SQLAlchemy, and PostgreSQL, with IGDB integration for game metadata.",
    contributions: [
      "Designed the backend application architecture.",
      "Developed REST API endpoints.",
      "Integrated the IGDB API.",
      "Implemented SQLAlchemy database models.",
      "Configured PostgreSQL through Supabase.",
      "Worked with game metadata and image resources.",
    ],
    features: [
      "Game metadata retrieval",
      "External API integration",
      "Structured REST endpoints",
      "Relational database management",
      "Game image metadata",
    ],
    architecture:
      "FastAPI → Service Layer → IGDB API / SQLAlchemy → PostgreSQL (Supabase).",
      screenshots: [
  {
    src: "/images/projects/bitto/explore.webp",
    caption: "01 — Game discovery and catalogue search",
  },
  {
    src: "/images/projects/bitto/diary.webp",
    caption: "02 — Personal gaming diary and reviews",
  },
  {
    src: "/images/projects/bitto/feed.webp",
    caption: "03 — Community activity and social interactions",
  },
  {
    src: "/images/projects/bitto/profile.webp",
    caption: "04 — Player profiles and progression",
  },
],
  },

  fridgemind: {
    role: "Independent Full-Stack Developer",
    type: "Personal Project — Prototype",
    overview:
      "FridgeMind AI is a food inventory management application designed to help households organize food items and explore more sustainable consumption habits.",
    challenge:
      "Creating a connected mobile and backend system that makes household inventory management straightforward.",
    approach:
      "Developed a Flutter frontend connected to a FastAPI backend, using PostgreSQL in a Docker-based local development environment.",
    contributions: [
      "Designed the backend database structure.",
      "Implemented inventory API endpoints.",
      "Configured PostgreSQL using Docker.",
      "Developed the Flutter inventory interface.",
      "Connected the mobile frontend to the backend.",
      "Established a foundation for future intelligent features.",
    ],
    features: [
      "Food inventory management",
      "Add and retrieve inventory items",
      "Mobile application interface",
      "REST API integration",
      "Containerized database environment",
    ],
    architecture:
      "Flutter → FastAPI REST API → SQLAlchemy → PostgreSQL (Docker).",
  },

  "blood-link": {
    role: "Full-Stack Development Contributor",
    type: "University Graduation Project",
    overview:
      "Blood Link is a healthcare management platform designed to connect blood donors, hospitals, and blood banks within a centralized digital system.",
    challenge:
      "Improving coordination between different participants in the blood donation process while maintaining organized records and secure access.",
    approach:
      "Developed a web-based system using Node.js, Express.js, and MySQL to manage users, requests, and donation-related information.",
    contributions: [
      "Contributed to full-stack application development.",
      "Worked with relational database structures.",
      "Contributed to authentication and verification workflows.",
      "Supported implementation of donation management features.",
    ],
    features: [
      "Donor registration",
      "User authentication and verification",
      "Blood donation requests",
      "Donation history",
      "Hospital and blood bank management",
      "Notifications",
    ],
    architecture:
      "Web Interface → Node.js / Express.js → MySQL Database.",
  },
};
