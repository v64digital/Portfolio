import type { IconType } from "react-icons";
import {
  SiBootstrap,
  SiCloudinary,
  SiCss,
  SiDart,
  SiDocker,
  SiFlask,
  SiFlutter,
  SiFramer,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiLaravel,
  SiOpenapiinitiative,
  SiOpenjdk,
  SiPhp,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiSqlite,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { TbApi } from "react-icons/tb";
import { Code2, Database, HardDrive } from "lucide-react";
import type { ComponentType, CSSProperties, SVGProps } from "react";

type AnyIcon = IconType | ComponentType<SVGProps<SVGSVGElement> & { strokeWidth?: number }>;


const ICONS: Record<string, AnyIcon> = {
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  PHP: SiPhp,
  Python: SiPython,
  Java: SiOpenjdk,
  HTML5: SiHtml5,
  CSS3: SiCss,
  React: SiReact,
  Laravel: SiLaravel,
  Flask: SiFlask,
  "Tailwind CSS": SiTailwindcss,
  Bootstrap: SiBootstrap,
  "Framer Motion": SiFramer,
  Flutter: SiFlutter,
  Dart: SiDart,
  PostgreSQL: SiPostgresql,
  Supabase: SiSupabase,
  SQLite: SiSqlite,
  Oracle: Database,
  SQL: Database,
  Git: SiGit,
  GitHub: SiGithub,
  "REST APIs": TbApi,
  OpenAPI: SiOpenapiinitiative,
  JWT: SiJsonwebtokens,
  Docker: SiDocker,
  Postman: SiPostman,
  Cloudinary: SiCloudinary,
  "VS Code": Code2,
  "Local Storage": HardDrive,
};


export const SKILL_COLORS: Record<string, string> = {
  React: "#174a8b",
  TypeScript: "#174a8b",
  Laravel: "#174a8b",
  PostgreSQL: "#174a8b",
  "Tailwind CSS": "#174a8b",
  "REST APIs": "#174a8b",
  OpenAPI: "#174a8b",
  Docker: "#174a8b",
  JavaScript: "#174a8b",
  PHP: "#174a8b",
  Python: "#174a8b",
  Java: "#174a8b",
  HTML5: "#174a8b",
  CSS3: "#174a8b",
  Bootstrap: "#174a8b",
  "Framer Motion": "#174a8b",
  Flutter: "#174a8b",
  Dart: "#174a8b",
  Supabase: "#174a8b",
  SQLite: "#174a8b",
  Oracle: "#174a8b",
  Git: "#174a8b",
  GitHub: "#dbe6f1",
  JWT: "#174a8b",
  Postman: "#174a8b",
  Cloudinary: "#174a8b",
  "VS Code": "#174a8b",
  "Local Storage": "#174a8b",
};

export function getSkillColor(name: string): string {
  return SKILL_COLORS[name] ?? "#66788d";
}


const LIGHT_OVERRIDES: Record<string, string> = {
  JavaScript: "#174a8b",
  GitHub: "#174a8b",
  "Local Storage": "#174a8b",
};


export function themedSkillColor(name: string): string {
  return LIGHT_OVERRIDES[name] ? `var(--brand-${slug(name)})` : getSkillColor(name);
}

function slug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export function getSkillGlow(name: string): string {
  const color = SKILL_COLORS[name] ?? "#66788d";
  if (color.startsWith("#") && color.length === 7) {
    const r = parseInt(color.slice(1, 3), 16);
    const g = parseInt(color.slice(3, 5), 16);
    const b = parseInt(color.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, 0.28)`;
  }
  return "rgba(255, 255, 255, 0.12)";
}

export function hasSkillIcon(name: string) {
  return name in ICONS;
}

export function SkillIcon({
  name,
  className,
  useBrandColor = false,
  style,
}: {
  name: string;
  className?: string;
  useBrandColor?: boolean;
  style?: CSSProperties;
}) {
  const Icon = ICONS[name] ?? Code2;
  const brandColor = SKILL_COLORS[name];

  return (
    <Icon
      className={className}
      aria-hidden="true"
      focusable="false"
      strokeWidth={name === "REST APIs" ? 1.8 : 1.5}
      style={{
        ...(useBrandColor && brandColor ? { color: brandColor } : {}),
        ...style,
      }}
    />
  );
}
