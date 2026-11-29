import { ProjectItem } from "@/types/portfolio";

export const projects: ProjectItem[] = [
  {
    id: "maharashtra-info",
    name: "Maharashtra Info",
    category: "Full-Stack Web Application",
    technologies: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "PostgreSQL",
      "Drizzle ORM",
      "REST APIs",
    ],
    liveUrl: "https://www.maharashtrainfos.com/",
    description:
      "Built a full-stack platform with a real-time advertisement banner delivery system and a system administration dashboard.",
    contributions: [
      "Developed a real-time advertisement banner delivery system.",
      "Implemented a system administration dashboard.",
      "Developed server-side data validation.",
      "Implemented secure record purging.",
      "Developed a subscription-tier module using PostgreSQL and Drizzle ORM.",
    ],
  },
  {
    id: "babalagin",
    name: "BabaLagin Matrimonial Platform",
    category: "Full-Stack Web Application",
    technologies: ["Next.js", "React", "Tailwind CSS", "REST APIs", "Vercel"],
    liveUrl: "https://babalagin-five.vercel.app/",
    description:
      "Developed backend REST API endpoints for real-time requests, asynchronous data sorting, and protected session validation.",
    contributions: [
      "Developed secure backend REST API endpoints.",
      "Implemented asynchronous data sorting.",
      "Developed protected session validation.",
      "Implemented identity-screening logic.",
      "Implemented privacy safeguards.",
      "Built adaptive frontend layouts for cross-device compatibility.",
    ],
  },
];
