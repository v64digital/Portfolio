import { useEffect, useState, type CSSProperties, type MouseEvent } from "react";
import { ArrowRight, Building2, FileText, Mail } from "lucide-react";
import { AnimatedGithubIcon } from "@/components/ui/AnimatedGithubIcon";
import { PROFILE } from "@/content/portfolio";
import { CV_HREF, getCvLinkProps } from "@/lib/cv-link";
import { ASSETS } from "@/lib/assets";
import { useLocalTime } from "@/lib/use-local-time";
import { useTheme } from "@/lib/use-theme";
import { SplitFlapText } from "@/components/ui/SplitFlapText";
import ShinyText from "@/components/ui/ShinyText";
import LogoLoop from "@/components/ui/LogoLoop";
import { SkillIcon, themedSkillColor } from "./SkillIcon";
import { ProfileModal } from "./ProfileModal";
import { PortraitCard } from "./PortraitCard";


const CORE_STACK = [
  "React",
  "JavaScript",
  "Laravel",
  "PHP",
  "PostgreSQL",
  "Tailwind CSS",
  "Docker",
] as const;
const CORE_LOGOS = CORE_STACK.map((tech) => ({ title: tech }));

const FOCUS =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

const brandColor = themedSkillColor;


const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons";
const LOGOS: Record<string, { src: string; invertInDark?: boolean }> = {
  React: { src: `${DEVICON}/react/react-original.svg` },
  JavaScript: { src: `${DEVICON}/javascript/javascript-original.svg` },
  Laravel: { src: `${DEVICON}/laravel/laravel-original.svg` },
  PHP: { src: `${DEVICON}/php/php-original.svg` },
  PostgreSQL: { src: `${DEVICON}/postgresql/postgresql-original.svg` },
  "Tailwind CSS": { src: `${DEVICON}/tailwindcss/tailwindcss-original.svg` },
  Docker: { src: `${DEVICON}/docker/docker-original.svg` },
};

function StackChip({ tech }: { tech: string }) {
  const logo = LOGOS[tech];
  return (
    <span
      className="skeuo-key squircle [--r:7px] inline-flex h-8 items-center gap-2 whitespace-nowrap pl-2.5 pr-3 text-[12.5px] font-medium leading-none text-fg transition-[color,border-color,background-color] duration-150 hover:border-[color-mix(in_oklab,var(--brand)_45%,transparent)] hover:bg-[color-mix(in_oklab,var(--brand)_8%,var(--surface-2))] hover:text-fg"
      style={{ "--brand": brandColor(tech) } as CSSProperties}
    >
      {logo ? (
        <img
          src={logo.src}
          alt=""
          width={16}
          height={16}
          decoding="async"
          draggable={false}
          
          style={{ width: 16, height: 16 }}
          className={`shrink-0 object-contain ${logo.invertInDark ? "dark:invert" : ""}`}
        />
      ) : (
        <SkillIcon name={tech} className="h-4 w-4 shrink-0" style={{ color: "var(--brand)" }} />
      )}
      {tech}
    </span>
  );
}

function scrollToHash(e: MouseEvent<HTMLAnchorElement>, hash: string) {
  const el = document.getElementById(hash.slice(1));
  if (!el) return;
  e.preventDefault();
  el.scrollIntoView({ behavior: "smooth" });
}

export function Hero() {
  const time = useLocalTime(PROFILE.timezone, { seconds: true });
  const { dark } = useTheme();
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  useEffect(() => {
    const handleOpen = () => setIsProfileModalOpen(true);
    window.addEventListener("open-photo-modal", handleOpen);
    return () => window.removeEventListener("open-photo-modal", handleOpen);
  }, []);

  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="hero-glow absolute inset-x-0 top-0 -z-10 h-full pointer-events-none opacity-100"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 pointer-events-none opacity-[0.28] dark:opacity-[0.16] [background-image:radial-gradient(var(--fg-subtle)_0.75px,transparent_0.75px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_42%,#0b1b2b_45%,transparent_100%)]"
      />

      <div className="mx-auto w-full max-w-[1120px] px-4 pt-[104px] pb-14 sm:px-6 sm:pt-[104px] sm:pb-16 lg:py-0">
        <div className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:min-h-[100dvh] lg:content-center lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-10 lg:pb-10 lg:pt-[86px] xl:grid-cols-[minmax(0,1fr)_285px] xl:gap-12 min-[90rem]:grid-cols-[minmax(0,1fr)_290px] min-[90rem]:gap-14">
          
          <div className="min-w-0">
            
            <div
              className="enter mb-3 sm:mb-4.5 flex items-center gap-2.5 sm:gap-3"
              style={step(0)}
            >
              <img
                src={ASSETS.profile.photo}
                alt=""
                width={40}
                height={40}
                className="h-9 w-9 sm:h-10 sm:w-10 shrink-0 rounded-full object-cover object-[50%_45%] ring-1 ring-[var(--edge)] lg:hidden"
              />
              <div className="inline-flex max-w-full flex-wrap items-center gap-x-2.5 gap-y-1 glass-pill rounded-[14px] sm:rounded-full min-h-7 py-1 px-3 text-[11px] sm:text-[12px] leading-none select-none">
                <span className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="relative flex h-1.5 w-1.5 shrink-0">
                    <span className="absolute inset-0 rounded-full bg-gold opacity-60 motion-safe:animate-ping motion-safe:[animation-duration:2.6s] motion-safe:[animation-iteration-count:3]" />
                    <span className="relative h-1.5 w-1.5 rounded-full bg-gold" />
                  </span>
                  <span className="font-medium text-fg">Available for Full-time Work</span>
                </span>
                <span aria-hidden="true" className="hidden h-3 w-px bg-line-strong sm:block" />
                <span className="font-medium text-fg-muted">{PROFILE.location.split(",")[0]}</span>
                <span aria-hidden="true" className="hidden h-3 w-px bg-line-strong sm:block" />
                <span className="inline-flex items-center gap-1.5 text-fg-muted">
                  <SplitFlapText
                    text={time ?? "--:--:--"}
                    padTo={8}
                    charset="0123456789"
                    intro={false}
                    loop={false}
                    tileStyle="minimal"
                    tileColor="transparent"
                    textColor="var(--fg)"
                    fontSize={11.5}
                    gap={0}
                    tileRadius={0}
                    flipsPerChar={1}
                    flipDuration={0.06}
                    stagger={0}
                    glare={0}
                    depth={0}
                    className="hero-clock skeuo-well rounded-[5px] px-1 py-0.5"
                    style={{ fontFamily: "var(--font-sans)", fontWeight: 500, letterSpacing: 0 }}
                  />
                  <span className="font-mono text-[11.5px] text-fg-subtle">
                    {PROFILE.timezoneLabel}
                  </span>
                </span>
              </div>
            </div>

            
            <h1
              id="hero-title"
              aria-label="V64 Digital — Mr Damilare"
              className="uppercase text-[clamp(28px,7.4vw,46px)] sm:text-[52px] lg:text-[58px] xl:text-[64px] font-bold tracking-[-0.038em] leading-[1.04] select-none"
            >
              <span className="enter inline-block text-gold" style={step(1)}>
                <ShinyText
                  text="V64 Digital"
                  color={dark ? "#174a8b" : "#174a8b"}
                  shineColor={dark ? "#f5f9fd" : "#f5f9fd"}
                  speed={4.5}
                  delay={1.5}
                  shineWidth={35}
                  easing="smooth"
                  trigger="loop"
                  pauseOnHover
                />
              </span>{" "}
              <span className="enter inline-block text-fg" style={step(1.3)}>
                — Mr Damilare
              </span>
            </h1>

            
            <div className="enter mt-3 sm:mt-4" style={step(2)}>
              <p className="text-[20px] sm:text-[25px] font-semibold leading-[1.2] tracking-[-0.025em] text-fg">
                Senior Web Developer
              </p>
              <div className="mt-2">
                <span className="inline-flex items-center gap-2 rounded-lg border border-gold/30 bg-gold/[0.08] px-2.5 py-1 text-[13.5px] sm:text-[14.5px] font-medium text-fg">
                  <Building2
                    aria-hidden="true"
                    strokeWidth={1.9}
                    className="h-4 w-4 text-gold shrink-0"
                  />
                  <span>Leading nine service sites at V64 Digital</span>
                </span>
              </div>
            </div>

            
            <div className="enter mt-3.5 sm:mt-4.5 max-w-[32em] lg:max-w-[38em]" style={step(3)}>
              <p className="text-[16px] sm:text-[19px] font-medium leading-[1.45] tracking-[-0.015em] text-fg text-balance">
                Senior developer building and leading{" "}
                <span className="whitespace-nowrap font-semibold">production</span> websites for
                real&nbsp;businesses — designed for{" "}
                <span className="whitespace-nowrap font-semibold">speed</span>, clarity and
                conversion.
              </p>
            </div>

            
            <div
              className="enter mt-5 sm:mt-6 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3"
              style={step(4)}
            >
              <a
                href={`mailto:${PROFILE.email}`}
                className={`btn-apple skeuo-key-ink group inline-flex h-11 sm:h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full px-3 sm:px-6 text-[13px] sm:text-[14px] font-medium tracking-[-0.01em] select-none ${FOCUS}`}
              >
                <Mail
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="h-4 w-4 transition-transform duration-300 ease-[var(--ease-out)] group-hover:-translate-y-px group-hover:-rotate-[10deg] motion-reduce:transition-none"
                />
                Email me
              </a>

              <a
                href="#projects"
                onClick={(e) => scrollToHash(e, "#projects")}
                className={`btn-apple skeuo-key group inline-flex h-11 sm:h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full px-3 sm:px-5 text-[13px] sm:text-[14px] font-medium tracking-[-0.01em] select-none ${FOCUS}`}
              >
                View projects
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="h-4 w-4 transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </a>

              {CV_HREF ? (
                <a
                  href={CV_HREF}
                  {...getCvLinkProps()}
                  className={`btn-apple skeuo-key group inline-flex md:hidden h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full px-3 text-[13px] font-medium tracking-[-0.01em] select-none ${FOCUS}`}
                  aria-label="Download CV"
                >
                  <FileText
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="h-4 w-4 text-gold transition-transform duration-300 ease-[var(--ease-out)] group-hover:-translate-y-px motion-reduce:transition-none"
                  />
                  Download CV
                </a>
              ) : null}

              {PROFILE.github ? (
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  title="GitHub profile"
                  className={`btn-apple skeuo-key group inline-flex h-11 items-center justify-center gap-2 rounded-full px-3 text-[13px] font-medium sm:h-11 sm:w-11 sm:px-0 ${FOCUS}`}
                >
                  <span className="inline-flex transition-transform duration-300 ease-[var(--ease-out)] group-hover:-rotate-[8deg] group-hover:scale-110 motion-reduce:transition-none">
                    <AnimatedGithubIcon
                      className="h-[18px] w-[18px] shrink-0"
                      dark={dark}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="sm:hidden font-medium">GitHub</span>
                </a>
              ) : null}
            </div>

            
            <div className="enter mt-7 sm:mt-8 max-w-[560px]" style={step(5.5)}>
              <div className="flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.12em] text-fg-subtle">
                <span>Core stack</span>
                <span aria-hidden="true" className="h-px w-10 bg-line-strong" />
              </div>
              <div className="mt-2.5">
                <LogoLoop
                  logos={CORE_LOGOS}
                  renderItem={(item: { title: string }) => <StackChip tech={item.title} />}
                  speed={24}
                  direction="left"
                  logoHeight={32}
                  gap={8}
                  hoverSpeed={6}
                  fadeOut
                  fadeOutWidth={0.045}
                  intro={false}
                  draggable
                  ariaLabel="Core stack"
                  style={{ "--logoloop-pad": "3px" } as CSSProperties}
                />
              </div>
            </div>
          </div>

          
          <div
            className="enter-settle flex flex-col items-center lg:items-end justify-center gap-2.5 w-full max-w-[276px] sm:max-w-[280px] mx-auto lg:mx-0"
            style={step(2)}
          >
            
            <div className="w-full pr-0.5 text-left">
              <blockquote className="border-l-2 border-gold/65 pl-3 text-pretty text-fg/80 text-[11.5px] sm:text-[12px] font-normal leading-[1.45] tracking-[-0.01em]">
                <span
                  aria-hidden="true"
                  className="font-serif text-[16px] leading-none text-gold font-normal mr-1 select-none"
                >
                  “
                </span>
                I turn service businesses into clear, fast websites that earn trust and generate
                enquiries.
                <span
                  aria-hidden="true"
                  className="font-serif text-[16px] leading-none text-gold font-normal ml-0.5 select-none"
                >
                  ”
                </span>
              </blockquote>
              <div className="-mt-0.5 flex items-center justify-end pr-0.5">
                <div className="h-6.5 w-25 shrink-0">
                  <img
                    src={ASSETS.profile.signatureTransparent}
                    alt={`${PROFILE.shortName} signature mark`}
                    width={679}
                    height={298}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain dark:invert dark:brightness-150"
                  />
                </div>
              </div>
            </div>

            <PortraitCard onView={() => setIsProfileModalOpen(true)} />
          </div>
        </div>
      </div>

      <ProfileModal open={isProfileModalOpen} onOpenChange={setIsProfileModalOpen} />
    </section>
  );
}
