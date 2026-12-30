import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaNodeJs,
  FaPhp,
  FaGitAlt,
  FaGithub,
  FaPython,
  FaDocker,
  FaAws,
  FaDatabase,
  FaCode,
} from "react-icons/fa";
import {
  SiMysql,
  SiTypescript,
  SiTailwindcss,
  SiNextdotjs,
  SiMongodb,
  SiPostgresql,
  SiFirebase,
  SiCloudflare,
  SiExpress,
} from "react-icons/si";

export const SKILL_ICON_OPTIONS = [
  { key: "html", label: "HTML5", colorClass: "text-orange-500" },
  { key: "css", label: "CSS3", colorClass: "text-blue-500" },
  { key: "javascript", label: "JavaScript", colorClass: "text-yellow-400" },
  { key: "typescript", label: "TypeScript", colorClass: "text-blue-400" },
  { key: "react", label: "React", colorClass: "text-cyan-400" },
  { key: "nextjs", label: "Next.js", colorClass: "text-gray-100" },
  { key: "tailwind", label: "Tailwind CSS", colorClass: "text-cyan-300" },
  { key: "nodejs", label: "Node.js", colorClass: "text-green-500" },
  { key: "express", label: "Express.js", colorClass: "text-gray-300" },
  { key: "php", label: "PHP", colorClass: "text-indigo-400" },
  { key: "python", label: "Python", colorClass: "text-yellow-300" },
  { key: "mysql", label: "MySQL", colorClass: "text-sky-500" },
  { key: "mongodb", label: "MongoDB", colorClass: "text-green-400" },
  { key: "postgresql", label: "PostgreSQL", colorClass: "text-sky-400" },
  { key: "firebase", label: "Firebase", colorClass: "text-amber-400" },
  { key: "cloudflare", label: "Cloudflare", colorClass: "text-orange-400" },
  { key: "docker", label: "Docker", colorClass: "text-blue-400" },
  { key: "aws", label: "AWS", colorClass: "text-orange-300" },
  { key: "git", label: "Git", colorClass: "text-red-500" },
  { key: "github", label: "GitHub", colorClass: "text-gray-200" },
  { key: "database", label: "Database", colorClass: "text-emerald-400" },
  { key: "code", label: "Generic Code", colorClass: "text-(--primary)" },
];

const ICON_COMPONENTS = {
  html: FaHtml5,
  css: FaCss3Alt,
  javascript: FaJsSquare,
  typescript: SiTypescript,
  react: FaReact,
  nextjs: SiNextdotjs,
  tailwind: SiTailwindcss,
  nodejs: FaNodeJs,
  express: SiExpress,
  php: FaPhp,
  python: FaPython,
  mysql: SiMysql,
  mongodb: SiMongodb,
  postgresql: SiPostgresql,
  firebase: SiFirebase,
  cloudflare: SiCloudflare,
  docker: FaDocker,
  aws: FaAws,
  git: FaGitAlt,
  github: FaGithub,
  database: FaDatabase,
  code: FaCode,
};

export function renderSkillIcon(iconKey, customColorClass) {
  const option = SKILL_ICON_OPTIONS.find((opt) => opt.key === iconKey);
  const IconComponent = ICON_COMPONENTS[iconKey] || FaCode;
  const colorClass = customColorClass || option?.colorClass || "text-(--primary)";
  return <IconComponent className={colorClass} aria-hidden="true" />;
}
