import type { CSSProperties } from "react";
import { BookOpen, GraduationCap, MapPin } from "lucide-react";
import { EDUCATION } from "@/content/portfolio";
import { Reveal, SECTION, SectionHeader } from "./Reveal";


export function Education() {
  const school = EDUCATION[0];

  return (
    <section id="education" aria-labelledby="education-title" className={SECTION}>
      <SectionHeader
        id="education-title"
        title="Education"
        lede={`${school.title} at ${school.org}, ${school.detail}.`}
      />

      <div className="grid gap-5">
        <Reveal className="slide-from-left">
          <article
            className="edu-card squircle [--r:24px] p-5 sm:p-7"
            style={{ "--c": "var(--fg-subtle)" } as CSSProperties}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
              <div className="flex min-w-0 items-center gap-4">
                <img
                  src={school.logo}
                  alt={`${school.org} logo`}
                  width={64}
                  height={64}
                  decoding="async"
                  draggable={false}
                  className="h-16 w-16 shrink-0 rounded-[14px] border border-line bg-surface-1 object-contain p-1.5"
                />
                <div className="min-w-0">
                  <h3 className="text-[22px] font-semibold leading-[1.15] tracking-[-0.03em] text-fg sm:text-[24px]">
                    {school.title}
                  </h3>
                  <p className="mt-1 text-[14px] text-fg-muted">{school.org}</p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[13px] text-fg-subtle">
                    <MapPin aria-hidden="true" strokeWidth={1.75} className="h-3.5 w-3.5" />
                    {school.detail}
                  </p>
                </div>
              </div>
              <span className="edu-pill inline-flex shrink-0 items-center rounded-full px-3 py-1 font-mono text-[12px] tabular-nums text-fg">
                {school.period}
              </span>
            </div>

            <dl className="mt-5 grid gap-px overflow-hidden rounded-[14px] border border-line bg-[var(--line)] text-[13.5px] sm:grid-cols-2">
              <div className="bg-surface-1 px-4 py-3">
                <dt className="flex items-center gap-1.5 text-fg-subtle">
                  <GraduationCap aria-hidden="true" strokeWidth={1.75} className="h-4 w-4" />
                  Focus
                </dt>
                <dd className="mt-1 font-medium text-fg">
                  {school.title} · {school.period}
                </dd>
              </div>
              <div className="bg-surface-1 px-4 py-3">
                <dt className="flex items-center gap-1.5 text-fg-subtle">
                  <BookOpen aria-hidden="true" strokeWidth={1.75} className="h-4 w-4" />
                  Institution
                </dt>
                <dd className="mt-1 font-medium text-fg">{school.org}</dd>
              </div>
            </dl>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
