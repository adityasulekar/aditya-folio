import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiHtml5,
  SiCss,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiVite,
  SiNodedotjs,
  SiOpenapiinitiative,
  SiFlask,
  SiPostgresql,
  SiMongodb,
  SiDrizzle,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
} from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import {
  Database,
  ShieldCheck,
  Lock,
  MonitorSmartphone,
  Workflow,
  Code2,
  Bug,
  GitPullRequest,
  Boxes,
  Binary,
  Network,
} from "lucide-react";

interface SkillIconProps {
  iconKey: string;
  className?: string;
}

export function SkillIcon({ iconKey, className = "w-4 h-4" }: SkillIconProps) {
  switch (iconKey) {
    case "javascript":
      return <SiJavascript className={className} />;
    case "typescript":
      return <SiTypescript className={className} />;
    case "python":
      return <SiPython className={className} />;
    case "java":
      return <FaJava className={className} />;
    case "sql":
      return <Database className={className} />;
    case "html":
      return <SiHtml5 className={className} />;
    case "css":
      return <SiCss className={className} />;
    case "react":
      return <SiReact className={className} />;
    case "nextjs":
      return <SiNextdotjs className={className} />;
    case "tailwind":
      return <SiTailwindcss className={className} />;
    case "vite":
      return <SiVite className={className} />;
    case "responsive":
      return <MonitorSmartphone className={className} />;
    case "nodejs":
      return <SiNodedotjs className={className} />;
    case "api":
      return <Network className={className} />;
    case "openapi":
      return <SiOpenapiinitiative className={className} />;
    case "flask":
      return <SiFlask className={className} />;
    case "shield":
      return <ShieldCheck className={className} />;
    case "lock":
      return <Lock className={className} />;
    case "postgresql":
      return <SiPostgresql className={className} />;
    case "mongodb":
      return <SiMongodb className={className} />;
    case "drizzle":
      return <SiDrizzle className={className} />;
    case "database":
      return <Database className={className} />;
    case "schema":
      return <Workflow className={className} />;
    case "git":
      return <SiGit className={className} />;
    case "github":
      return <SiGithub className={className} />;
    case "postman":
      return <SiPostman className={className} />;
    case "vercel":
      return <SiVercel className={className} />;
    case "review":
      return <GitPullRequest className={className} />;
    case "debug":
      return <Bug className={className} />;
    case "sdlc":
      return <Code2 className={className} />;
    case "oop":
      return <Boxes className={className} />;
    case "dsa":
      return <Binary className={className} />;
    default:
      return <Code2 className={className} />;
  }
}
