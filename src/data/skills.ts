import { SkillCategory } from "@/types/portfolio";

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    shortLabel: "Languages",
    skills: [
      { name: "JavaScript", iconKey: "javascript" },
      { name: "TypeScript", iconKey: "typescript" },
      { name: "Python", iconKey: "python" },
      { name: "Java", iconKey: "java" },
      { name: "SQL", iconKey: "sql" },
      { name: "HTML", iconKey: "html" },
      { name: "CSS", iconKey: "css" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    shortLabel: "Frontend",
    skills: [
      { name: "React.js", iconKey: "react" },
      { name: "Next.js", iconKey: "nextjs" },
      { name: "Tailwind CSS", iconKey: "tailwind" },
      { name: "Vite", iconKey: "vite" },
      { name: "Responsive Web Design", iconKey: "responsive" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development & APIs",
    shortLabel: "Backend",
    skills: [
      { name: "Node.js", iconKey: "nodejs" },
      { name: "REST API Design", iconKey: "api" },
      { name: "OpenAPI", iconKey: "openapi" },
      { name: "Flask", iconKey: "flask" },
      { name: "Session Validation", iconKey: "shield" },
      { name: "Authentication", iconKey: "lock" },
    ],
  },
  {
    id: "databases",
    title: "Databases & ORM",
    shortLabel: "Databases",
    skills: [
      { name: "PostgreSQL", iconKey: "postgresql" },
      { name: "MongoDB", iconKey: "mongodb" },
      { name: "Drizzle ORM", iconKey: "drizzle" },
      { name: "Relational Database Design", iconKey: "database" },
      { name: "Schema Design", iconKey: "schema" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Development Practices",
    shortLabel: "Tools",
    skills: [
      { name: "Git", iconKey: "git" },
      { name: "GitHub", iconKey: "github" },
      { name: "Postman", iconKey: "postman" },
      { name: "Vercel", iconKey: "vercel" },
      { name: "Code Reviews", iconKey: "review" },
      { name: "Debugging", iconKey: "debug" },
      { name: "SDLC", iconKey: "sdlc" },
    ],
  },
  {
    id: "fundamentals",
    title: "Computer Science Fundamentals",
    shortLabel: "CS Core",
    skills: [
      { name: "Object-Oriented Programming", iconKey: "oop" },
      { name: "Data Structures and Algorithms (Basics)", iconKey: "dsa" },
    ],
  },
];
