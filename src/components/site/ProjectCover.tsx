import type { Project } from "@/content/portfolio";

const THEME: Record<Project["id"], { bg: string; accent: string }> = {
  tiling: { bg: "#174a8b", accent: "#edf5fc" },
  roofing: { bg: "#174a8b", accent: "#f5f9fd" },
  electrical: { bg: "#09254a", accent: "#f5f9fd" },
  plumbing: { bg: "#174a8b", accent: "#edf5fc" },
  landscape: { bg: "#174a8b", accent: "#edf5fc" },
  cleaning: { bg: "#174a8b", accent: "#edf5fc" },
  catering: { bg: "#174a8b", accent: "#f5f9fd" },
  carpenters: { bg: "#174a8b", accent: "#f5f9fd" },
  builders: { bg: "#09254a", accent: "#f5f9fd" },
};


export function ProjectCover({ project }: { project: Project }) {
  const theme = THEME[project.id];
  const src = project.images?.[0] ?? `/projects/${project.id}-1.jpg`;

  return (
    <div
      className="@container relative aspect-[16/10] w-full overflow-hidden rounded-[18px]"
      style={{ background: theme.bg }}
    >
      <img
        src={src}
        alt={project.imageAlt ?? `${project.title} service website`}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(115deg,rgba(15, 53, 104, 0.82)_0%,rgba(15, 53, 104, 0.38)_48%,rgba(15, 53, 104, 0.08)_100%)]"
      />
      <div className="absolute inset-0 flex flex-col justify-between p-[clamp(14px,4cqw,28px)] text-white">
        <p
          className="text-[clamp(10px,2.4cqw,13px)] font-medium uppercase tracking-[0.14em]"
          style={{ color: theme.accent }}
        >
          {project.kind}
        </p>
        <div>
          <p className="font-poster text-[clamp(26px,8cqw,56px)] font-extrabold leading-none tracking-[-0.04em]">
            {project.title}
          </p>
          <p className="mt-1 max-w-[28ch] text-[clamp(11px,3cqw,16px)] leading-snug text-white/85">
            {project.coverLine ?? project.summary}
          </p>
        </div>
      </div>
    </div>
  );
}

export default ProjectCover;
