
export type ProjectScreenshot = {
  src: string;
  caption: string;
};

export type ProjectMedia = {
  layout: "mobile" | "tablet" | "desktop";
  screenshots: ProjectScreenshot[];
  video?: {
    src: string;
    poster: string;
    title: string;
    description: string;
    orientation: "portrait" | "landscape";
  };
};

export const projectMedia: Record<string, ProjectMedia> = {
  loven: {
    layout: "mobile",
    video: {
      src: "/images/projects/loven/demo.mp4",
      poster: "/images/projects/loven/discovery.webp",
      title: "See LOVEN in action.",
      description:
        "A recorded walkthrough of the mobile art marketplace, showcasing the application experience and its core functionality.",
      orientation: "portrait",
    },
    screenshots: [
      {
        src: "/images/projects/loven/onboarding.webp",
        caption: "Onboarding experience",
      },
      {
        src: "/images/projects/loven/discovery.webp",
        caption: "Artwork discovery",
      },
      {
        src: "/images/projects/loven/favorites.webp",
        caption: "Saved artwork",
      },
      {
        src: "/images/projects/loven/cart.webp",
        caption: "Shopping cart",
      },
    ],
  },

  leen: {
    layout: "tablet",
    video: {
      src: "/images/projects/leen/gameplay.mp4",
      poster: "/images/projects/leen/map.webp",
      title: "A little adventure.",
      description:
        "Explore LEEN's interactive adventure map, guided breathing exercises, speech practice, and character customization.",
      orientation: "landscape",
    },
    screenshots: [
      {
        src: "/images/projects/leen/title.webp",
        caption: "Welcome to LEEN",
      },
      {
        src: "/images/projects/leen/map.webp",
        caption: "Interactive adventure map",
      },
      {
        src: "/images/projects/leen/breathing.webp",
        caption: "Guided breathing exercises",
      },
      {
        src: "/images/projects/leen/practice.webp",
        caption: "Speech practice",
      },
      {
        src: "/images/projects/leen/rewards.webp",
        caption: "Rewards and achievements",
      },
      {
        src: "/images/projects/leen/avatar.webp",
        caption: "Character customization",
      },
    ],
  },

  chiqly: {
    layout: "mobile",
    screenshots: [
      {
        src: "/images/projects/chiqly/stylist.webp",
        caption: "Personal stylist interface",
      },
      {
        src: "/images/projects/chiqly/recommendations.webp",
        caption: "Outfit recommendations",
      },
      {
        src: "/images/projects/chiqly/refine.webp",
        caption: "Personalized preferences",
      },
      {
        src: "/images/projects/chiqly/saved.webp",
        caption: "Saved products",
      },
      {
        src: "/images/projects/chiqly/alerts.webp",
        caption: "Price alert prototype",
      },
      {
        src: "/images/projects/chiqly/profile.webp",
        caption: "Style profile",
      },
      {
        src: "/images/projects/chiqly/arabic.webp",
        caption: "Arabic localization prototype",
      },
    ],
  },

  bitto: {
    layout: "mobile",
    screenshots: [
      {
        src: "/images/projects/bitto/explore.webp",
        caption: "Game discovery",
      },
      {
        src: "/images/projects/bitto/diary.webp",
        caption: "Personal gaming diary",
      },
      {
        src: "/images/projects/bitto/feed.webp",
        caption: "Community feed",
      },
      {
        src: "/images/projects/bitto/profile.webp",
        caption: "Player profile",
      },
    ],
  },

  "blood-link": {
    layout: "desktop",
    screenshots: [
      {
        src: "/images/projects/blood-link/homepage.webp",
        caption: "Platform homepage",
      },
      {
        src: "/images/projects/blood-link/donor-dashboard.webp",
        caption: "Donor dashboard",
      },
      {
        src: "/images/projects/blood-link/admin-dashboard.webp",
        caption: "Administration dashboard",
      },
      {
        src: "/images/projects/blood-link/hospital-dashboard.webp",
        caption: "Hospital dashboard",
      },
      {
        src: "/images/projects/blood-link/eligibility.webp",
        caption: "Donation eligibility",
      },
      {
        src: "/images/projects/blood-link/inventory.webp",
        caption: "Blood inventory management",
      },
      {
        src: "/images/projects/blood-link/blood-bank-directory.webp",
        caption: "Blood bank directory",
      },
      {
        src: "/images/projects/blood-link/appointment.webp",
        caption: "Appointment management",
      },
      {
        src: "/images/projects/blood-link/erd.webp",
        caption: "Entity relationship diagram",
      },
    ],
  },

  fridgemind: {
    layout: "mobile",
    screenshots: [],
  },
};
