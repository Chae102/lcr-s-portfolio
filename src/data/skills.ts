import type { IconType } from "react-icons";
import { FaAws, FaJava } from "react-icons/fa";
import {
  SiArduino,
  SiCplusplus,
  SiDiscord,
  SiDocker,
  SiEspressif,
  SiFigma,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiHibernate,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiNginx,
  SiNotion,
  SiOpenai,
  SiPandas,
  SiPython,
  SiRaspberrypi,
  SiReact,
  SiSpringboot,
  SiSpringsecurity,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
} from "react-icons/si";
import type { ProjectAccent } from "./projects";

export type Skill = {
  name: string;
  icon: IconType;
  /** 로고 색 */
  color: string;
};

export type SkillGroup = {
  name: string;
  accent: ProjectAccent | "white";
  usedIn: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    name: "Frontend",
    accent: "blue",
    usedIn: "Pebble · REWIND · My Google · 오름",
    skills: [
      { name: "React", icon: SiReact, color: "#61dafb" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
      { name: "JavaScript", icon: SiJavascript, color: "#f7df1e" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38bdf8" },
      { name: "Vite", icon: SiVite, color: "#a78bfa" },
      { name: "HTML / CSS", icon: SiHtml5, color: "#e34f26" },
    ],
  },
  {
    name: "Backend & DB",
    accent: "green",
    usedIn: "빌려드립니다 · 오름",
    skills: [
      { name: "Java", icon: FaJava, color: "#f89820" },
      { name: "Spring Boot", icon: SiSpringboot, color: "#6db33f" },
      { name: "Spring Security", icon: SiSpringsecurity, color: "#6db33f" },
      { name: "Spring Data JPA", icon: SiHibernate, color: "#bcae79" },
      { name: "MySQL", icon: SiMysql, color: "#4479a1" },
      { name: "Supabase", icon: SiSupabase, color: "#3fcf8e" },
    ],
  },
  {
    name: "Infra & DevOps",
    accent: "purple",
    usedIn: "빌려드립니다 · 오름 · Pebble",
    skills: [
      { name: "AWS EC2", icon: FaAws, color: "#ff9900" },
      { name: "Docker", icon: SiDocker, color: "#2496ed" },
      { name: "Nginx", icon: SiNginx, color: "#009639" },
      { name: "GitHub Actions", icon: SiGithubactions, color: "#2088ff" },
      { name: "Vercel", icon: SiVercel, color: "#ffffff" },
    ],
  },
  {
    name: "Data & AI",
    accent: "yellow",
    usedIn: "오름",
    skills: [
      { name: "Python", icon: SiPython, color: "#3776ab" },
      { name: "pandas", icon: SiPandas, color: "#e70488" },
      { name: "OpenAI API", icon: SiOpenai, color: "#ffffff" },
    ],
  },
  {
    name: "Embedded & IoT",
    accent: "red",
    usedIn: "A.R.I. · 배틀 아레나",
    skills: [
      { name: "C / C++", icon: SiCplusplus, color: "#659ad2" },
      { name: "Arduino", icon: SiArduino, color: "#00979d" },
      { name: "Raspberry Pi", icon: SiRaspberrypi, color: "#c51a4a" },
      { name: "ESP32", icon: SiEspressif, color: "#e7352c" },
    ],
  },
  {
    name: "Tools",
    accent: "white",
    usedIn: "모든 프로젝트",
    skills: [
      { name: "Git", icon: SiGit, color: "#f05032" },
      { name: "GitHub", icon: SiGithub, color: "#ffffff" },
      { name: "Notion", icon: SiNotion, color: "#ffffff" },
      { name: "Figma", icon: SiFigma, color: "#f24e1e" },
      { name: "Discord", icon: SiDiscord, color: "#5865f2" },
    ],
  },
];
