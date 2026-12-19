import { FaHtml5, FaCss3Alt, FaJsSquare, FaReact, FaNodeJs, FaGitAlt, FaGithub, FaLinux } from "react-icons/fa";
import { SiMongodb, SiPostgresql, SiTailwindcss, SiExpress, SiPostman, SiVercel, SiMysql, SiTypescript, SiNextdotjs, SiDocker } from "react-icons/si";
import vs from "../assets/vs.webp";

// color: null  ->  uses the theme text colour (good for black/white logos)
export const skillGroups = [
  {
    id: "frontend",
    label: "Frontend",
    items: [
      { name: "HTML", Icon: FaHtml5, color: "#e34f26" },
      { name: "CSS", Icon: FaCss3Alt, color: "#2d7dd2" },
      { name: "JavaScript", Icon: FaJsSquare, color: "#f7c600" },
      { name: "TypeScript", Icon: SiTypescript, color: "#3178c6" },
      { name: "React", Icon: FaReact, color: "#22b8d6" },
      { name: "Next.js", Icon: SiNextdotjs, color: null },
      { name: "Tailwind", Icon: SiTailwindcss, color: "#38bdf8" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    items: [
      { name: "Node.js", Icon: FaNodeJs, color: "#5fa04e" },
      { name: "Express.js", Icon: SiExpress, color: null },
      { name: "MongoDB", Icon: SiMongodb, color: "#4db33d" },
      { name: "PostgreSQL", Icon: SiPostgresql, color: "#4a7fb5" },
      { name: "MySQL", Icon: SiMysql, color: "#4479a1" },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    items: [
      { name: "Docker", Icon: SiDocker, color: "#2496ed" },
      { name: "Git", Icon: FaGitAlt, color: "#f05032" },
      { name: "GitHub", Icon: FaGithub, color: null },
      { name: "Linux", Icon: FaLinux, color: null },
      { name: "VS Code", img: vs },
      { name: "Postman", Icon: SiPostman, color: "#ff6c37" },
      { name: "Vercel", Icon: SiVercel, color: null },
    ],
  },
];

export const allSkills = skillGroups.flatMap((g) => g.items);
export const skillByName = Object.fromEntries(allSkills.map((s) => [s.name, s]));
