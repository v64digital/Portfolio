import type { CSSProperties } from "react";
import { Briefcase, GitPullRequest, LayoutDashboard, Users } from "lucide-react";
import { EXPERIENCE } from "@/content/portfolio";
import { Reveal, SECTION, SectionHeader } from "./Reveal";

const ROLE_ICONS = [Briefcase, Users, GitPullRequest, LayoutDashboard] as const;


function Timeline() {
  const marks = EXPERIENCE.map((role, i) => ({
    at: (i / (EXPERIENCE.length - 1)) * 100,
    date: role.period,
    label: role.title,
    live: i === 0,
  }));

  return (
    <div aria-hidden="true" className="exp-timeline relative mx-2 mb-10 mt-1 h-[54px]">
      <span className="absolute inset-x-0 top-[7px] h-px bg-line-strong" />
      <span className="exp-timeline-fill absolute inset-x-0 top-[7px] h-px bg-fg" />
      {marks.map((m, i) => (
        <div
          key={m.date}
          className="exp-milestone absolute top-0 flex flex-col"
          style={
            {
              left: `${m.at}%`,
              "--i": i,
              transform:
                m.at === 100 ? "translateX(-100%)" : m.at === 0 ? "none" : "translateX(-50%)",
              alignItems: m.at === 100 ? "flex-end" : m.at === 0 ? "flex-start" : "center",
            } as CSSProperties
          }
        >
          <span
            className={`relative block h-[15px] w-[15px] rounded-full border-2 shadow-[0_0_0_4px_var(--bg)] ${
              m.live
                ? "border-[#174a8b] bg-[#174a8b] about-live-dot"
                : "border-fg bg-bg"
            }`}
          />
          <span className="mt-2 font-mono text-[12px] tabular-nums text-fg">{m.date}</span>
          <span className="hidden sm:inline whitespace-nowrap text-[12px] text-fg-subtle">
            {m.label}
          </span>
        </div>
      ))}
    </div>
  );
}


export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className={SECTION}>
      <SectionHeader
        id="experience-title"
        title="Experience"
        lede="Senior web development across production sites, client work and team leadership."
      />

      <Reveal>
        <Timeline />
      </Reveal>

      <ol className="grid gap-6">
        {EXPERIENCE.map((role, i) => {
          const Icon = ROLE_ICONS[i % ROLE_ICONS.length] ?? Briefcase;
          return (
            <Reveal
              as="li"
              index={i}
              key={role.title}
              className={i % 2 === 0 ? "slide-from-left" : "slide-from-right"}
            >
              <article className="exp-card tactile squircle [--r:28px] overflow-hidden bg-surface-2 p-5 sm:p-8">
                <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <div className="flex min-w-0 items-start gap-4">
                    <span
                      aria-hidden="true"
                      className="icon-tile-light squircle [--r:14px] grid h-12 w-12 shrink-0 place-items-center text-fg"
                    >
                      <Icon aria-hidden="true" strokeWidth={1.75} className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[24px] font-semibold leading-[1.1] tracking-[-0.03em] text-fg sm:text-[28px]">
                        {role.title}
                      </h3>
                      <p className="mt-1 text-[14px] text-fg-muted">
                        <span className="font-medium text-fg">{role.org}</span> · {role.detail}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-line-strong px-3 py-1 font-mono text-[12px] tabular-nums text-fg">
                    {i === 0 ? (
                      <span
                        aria-hidden="true"
                        className="about-live-dot relative h-2 w-2 rounded-full bg-[#174a8b]"
                      />
                    ) : null}
                    {role.period}
                  </span>
                </header>

                <p className="mt-5 max-w-[70ch] text-pretty text-[15.5px] leading-[1.6] text-fg-muted">
                  {role.summary}
                </p>

                <ul className="mt-5 grid gap-2.5 border-t border-line pt-5 sm:grid-cols-2">
                  {role.points.map((point) => (
                    <li key={point} className="flex gap-3 text-[14.5px] leading-[1.55] text-fg">
                      <span
                        aria-hidden="true"
                        className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-fg-subtle"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </ol>
    </section>
  );
}
