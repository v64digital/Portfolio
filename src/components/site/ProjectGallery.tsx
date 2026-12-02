import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { Project } from "@/content/portfolio";

const FOCUS =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]";


export function ProjectGallery({ project }: { project: Project }) {
  const images = project.images?.length
    ? project.images
    : [`/projects/${project.id}-1.jpg`, `/projects/${project.id}-2.jpg`];
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  useEffect(() => {
    setIndex(0);
  }, [project.id]);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + images.length) % images.length);
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, images.length]);

  const go = (step: number) => setIndex((i) => (i + step + images.length) % images.length);
  const current = images[index]!;

  return (
    <div className="relative overflow-hidden rounded-[18px] border border-[var(--line)] bg-surface-1">
      <div className="relative aspect-[16/10] w-full">
        <img
          src={current}
          alt={`${project.title} — image ${index + 1} of ${images.length}`}
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
          decoding="async"
        />
        <button
          type="button"
          onClick={() => setLightbox(true)}
          aria-label={`Enlarge ${project.title} image ${index + 1}`}
          className={`btn-apple btn-apple-secondary absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full ${FOCUS}`}
        >
          <Expand aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
        </button>
        {images.length > 1 ? (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={`Previous ${project.title} image`}
              className={`btn-apple btn-apple-secondary absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full ${FOCUS}`}
            >
              <ChevronLeft aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={`Next ${project.title} image`}
              className={`btn-apple btn-apple-secondary absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full ${FOCUS}`}
            >
              <ChevronRight aria-hidden="true" className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </>
        ) : null}
      </div>

      {images.length > 1 ? (
        <div className="flex items-center justify-between gap-3 px-3 py-2.5">
          <div className="flex gap-2">
            {images.map((src, i) => (
              <button
                type="button"
                key={src}
                onClick={() => setIndex(i)}
                aria-label={`Show ${project.title} image ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                className={`h-12 w-16 overflow-hidden rounded-md border-2 transition-colors ${
                  i === index ? "border-[var(--gold)]" : "border-transparent opacity-70"
                } ${FOCUS}`}
              >
                <img src={src} alt="" className="h-full w-full object-cover" loading="lazy" />
              </button>
            ))}
          </div>
          <span className="font-mono text-[12px] tabular-nums text-fg-subtle">
            {index + 1} / {images.length}
          </span>
        </div>
      ) : null}

      {lightbox ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} image ${index + 1} enlarged`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0b1b2b]/90 p-4"
          onClick={() => setLightbox(false)}
        >
          <button
            type="button"
            onClick={() => setLightbox(false)}
            aria-label="Close enlarged image"
            className={`btn-apple btn-apple-secondary absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full ${FOCUS}`}
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
          <img
            src={current}
            alt={`${project.title} — image ${index + 1} of ${images.length}`}
            className="max-h-full max-w-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      ) : null}
    </div>
  );
}

export default ProjectGallery;
