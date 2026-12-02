import { Code2, Megaphone, Handshake, Sparkles } from "lucide-react";
import background from "../assets/PurpleWallpaper.png";

import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiBootstrap,
  SiGit,
  SiGithub,
} from "react-icons/si";

import {
  FileSpreadsheet,
  Database,
  Table2,
  Workflow,
  BarChart3,
} from "lucide-react";

import {
  ShoppingBag,
  Orbit,
  Speech,
  UserRoundCheck,
  ChartNoAxesCombined,
  TicTacToe,
} from "lucide-react";

const skillGroups = [
  {
    title: "Front-End",
    subtitle: "Development",
    description:
      "Building responsive, interactive, and user-focused web experiences with modern technologies.",
    color: "#A78BFA",
    border: "border-violet-400/30",
    glow: "hover:shadow-violet-500/15",
    icon: Code2,
    skills: [
      { name: "HTML", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS", icon: SiCss, color: "#1572B6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Bootstrap", icon: SiBootstrap, color: "#7952B3" },
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
    ],
  },
  {
    title: "Data",
    subtitle: "Analysis",
    description:
      "Turning complex data into clear insights that support smarter, data-driven decisions.",
    color: "#78A9D4",
    border: "border-sky-400/30",
    glow: "hover:shadow-sky-500/15",
    icon: BarChart3,
    skills: [
      { name: "Excel", icon: FileSpreadsheet, color: "#217346" },
      { name: "Power BI", icon: BarChart3, color: "#F2C811" },
      { name: "SQL", icon: Database, color: "#4479A1" },
      { name: "Power Query", icon: Workflow, color: "#E5A000" },
      { name: "DAX", icon: Table2, color: "#F2C811" },
      {
        name: "Data Visualization",
        icon: ChartNoAxesCombined,
        color: "#38BDF8",
      },
    ],
  },
  {
    title: "Sales &",
    subtitle: "Marketing",
    description:
      "Driving customer engagement through effective communication, market awareness, and strategic selling.",
    color: "#D5A879",
    border: "border-orange-300/30",
    glow: "hover:shadow-orange-400/10",
    icon: Megaphone,
    skills: [
      { name: "Sales", icon: ShoppingBag, color: "#F59E0B" },
      { name: "Marketing", icon: Orbit, color: "#A78BFA" },
      { name: "Communication", icon: Speech, color: "#38BDF8" },
      { name: "Customer Engagement", icon: UserRoundCheck, color: "#34D399" },
      { name: "Negotiation", icon: Handshake, color: "#FB7185" },
      { name: "Strategy", icon: TicTacToe, color: "#F97316" },
    ],
  },
];

function SkillCard({ group, index }) {
  const MainIcon = group.icon;

  return (
    <div
      id="skills"
      className={`skill-card group relative overflow-hidden rounded-2xl border ${group.border} bg-[#1C2230]/80 p-5 backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl ${group.glow}`}
      style={{
        "--skill-color": group.color,
        animationDelay: `${index * 150}ms`,
      }}
    >
      {/* Decorative glow */}
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-10 blur-3xl transition-all duration-500 group-hover:opacity-30"
        style={{ backgroundColor: group.color }}
      />

      {/* Decorative corner */}
      <div
        className="absolute -right-8 -top-8 h-24 w-24 rounded-full border opacity-20 transition-all duration-500 group-hover:scale-125"
        style={{ borderColor: group.color }}
      />

      {/* Card header */}
      <div className="relative mb-5 flex items-start gap-3">
        <div
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110"
          style={{
            background: `linear-gradient(135deg, ${group.color}40, ${group.color}15)`,
            color: group.color,
          }}
        >
          <MainIcon size={30} strokeWidth={1.8} />
        </div>

        <div className="pt-1">
          <h3 className="text-xl font-bold leading-tight text-white">
            {group.title}
            <br />
            {group.subtitle}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-gray-400">
            {group.description}
          </p>
        </div>
      </div>

      <div
        className="mb-5 h-px w-full"
        style={{
          background: `linear-gradient(to right, ${group.color}70, transparent)`,
        }}
      />

      {/* Skills grid */}
      <div className="relative grid grid-cols-3 gap-3 sm:grid-cols-4">
        {group.skills.map((skill) => {
          const SkillIcon = skill.icon;

          return (
            <div
              key={skill.name}
              className="skill-item flex min-h-[85px] flex-col items-center justify-center gap-2 rounded-xl border border-white/[0.04] bg-white/[0.025] p-2 transition-all duration-300 hover:border-white/10 hover:bg-white/[0.06] hover:-translate-y-1"
            >
              <SkillIcon
                size={28}
                style={{ color: skill.color || group.color }}
              />
              <span className="text-center text-[11px] font-medium text-gray-300 sm:text-xs">
                {skill.name}
              </span>
            </div>
          );
        })}
      </div>

      {/* Bottom accent */}
      <div
        className="absolute bottom-0 left-0 h-[2px] w-0 transition-all duration-500 group-hover:w-full"
        style={{ backgroundColor: group.color }}
      />
    </div>
  );
}

export default function Skills() {
  return (
    <section
      style={{ backgroundImage: `url(${background})` }}
      id="skills"
      className="relative overflow-hidden bg-cover bg-center bg-no-repeat bg-fixed  px-5 py-17 sm:px-8 lg:px-16"
    >
      {/* Background decorations */}
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-violet-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-14 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/5 px-4 py-2 text-sm font-medium text-violet-300">
            <Sparkles size={15} />
            MY SKILLS
          </div>

          <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Skills &{" "}
            <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-blue-400 bg-clip-text text-transparent">
              Technologies
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
            A blend of technical and business skills to build creative
            solutions, analyze data, and create meaningful experiences.
          </p>

          <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-violet-500 to-blue-400" />
        </div>

        {/* Skills cards */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <SkillCard key={group.subtitle} group={group} index={index} />
          ))}
        </div>

        {/* Bottom footer */}
        <div className="mt-12 flex items-center justify-center gap-4">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-violet-500/60 sm:w-24" />

          <p className="text-xs font-semibold tracking-[0.25em] text-gray-400 sm:text-sm">
            <span className="text-violet-400">LEARN</span>
            <span className="mx-2 text-gray-600">•</span>
            <span className="text-blue-400">APPLY</span>
            <span className="mx-2 text-gray-600">•</span>
            <span className="text-purple-300">INNOVATE</span>
          </p>

          <div className="h-px w-12 bg-gradient-to-l from-transparent to-violet-500/60 sm:w-24" />
        </div>
      </div>
    </section>
  );
}
