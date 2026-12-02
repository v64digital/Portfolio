import { useEffect, useState } from "react";
import { FileText, Moon, Sun } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/content/portfolio";
import { CV_HREF, getCvLinkProps } from "@/lib/cv-link";
import { useTheme } from "@/lib/use-theme";
import { PillNav } from "@/components/ui/PillNav";
import { SlingButton } from "@/components/ui/SlingButton";
import { MobileBottomNav } from "./MobileBottomNav";
import { GradualBlur } from "@/components/ui/GradualBlur";

const SECTION_IDS = NAV_LINKS.map((l) => l.href.slice(1));

function useActiveSection() {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const allIds = ["home", ...SECTION_IDS];
    const els = allIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (!els.length || !("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            if (e.target.id === "home") {
              setActive("");
            } else {
              setActive(e.target.id);
            }
          }
        }
      },
      { rootMargin: "-30% 0px -50% 0px" },
    );

    els.forEach((el) => io.observe(el));

    const handleScroll = () => {
      const aboutEl = document.getElementById("about");
      if (aboutEl) {
        const rect = aboutEl.getBoundingClientRect();
        if (rect.top > window.innerHeight * 0.45) {
          setActive("");
        }
      } else if (window.scrollY < 200) {
        setActive("");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return active;
}

export function SiteNav() {
  const { dark, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const themeLabel = dark ? "Switch to light theme" : "Switch to dark theme";

  const navItems = NAV_LINKS.map((link) => ({
    label: link.label,
    href: link.href,
  }));

  return (
    <>
      
      <div className="hidden md:block">
        <GradualBlur
          position="top"
          target="page"
          height="6.5rem"
          strength={4.5}
          layers={10}
          curve="linear"
          exponential
          tint="var(--nav-tint)"
          autoHide
          zIndex={40}
        />
      </div>

      <header
        className={`absolute md:fixed inset-x-0 top-0 z-50 px-4 py-3 sm:px-6 sm:py-3.5 md:px-4 lg:px-8 transition-all duration-200 pointer-events-none ${
          scrolled
            ? "bg-transparent md:bg-bg/85 md:backdrop-blur-xl md:border-b md:border-line/40 md:shadow-xs"
            : "bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex max-w-[1240px] items-center justify-between md:gap-2 lg:grid lg:grid-cols-[1fr_auto_1fr] pointer-events-auto"
        >
          
          <div className="flex items-center justify-start">
            <a
              href="#home"
              aria-label={`${PROFILE.name}, back to top`}
              title={PROFILE.name}
              className="inline-flex items-center py-1.5 transition-opacity hover:opacity-80 select-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-focus rounded-sm"
            >
              <span
                aria-hidden="true"
                className="nav-wordmark font-poster text-[17px] font-extrabold uppercase leading-none tracking-[0.14em] sm:text-[18px]"
              >
                {PROFILE.shortName}
              </span>
            </a>
          </div>

          
          <div className="hidden md:flex justify-center md:max-lg:[&_.pill-nav\_\_item]:!px-1.5 md:max-lg:[&_.pill-nav]:!text-[11px]">
            <PillNav
              items={navItems}
              activeHref={active ? `#${active}` : ""}
              layout="joined"
              surface="glass"
              itemStyle="default"
              hoverEffect="fill"
              indicator="underline"
              collapse="never"
              ariaLabel="Sections"
              theme="auto"
              highlightColor="var(--gold)"
              highlightTextColor="var(--nav-pill-ink)"
              className={`transition-all duration-300 shadow-float ${scrolled ? "scale-[0.99] ring-1 ring-line/30" : ""}`}
            />
          </div>

          
          <div className="flex items-center justify-end gap-2.5 sm:gap-3 md:gap-1.5 lg:gap-3">
            
            {CV_HREF ? (
              <div className="hidden md:block">
                <a
                  href={CV_HREF}
                  {...getCvLinkProps()}
                  className="ios-glass-pill ios-glass-pill-interactive cursor-target group inline-flex h-9 sm:h-10 items-center justify-center gap-1.5 whitespace-nowrap px-3.5 md:px-3 lg:px-4 text-[12.5px] sm:text-[13px] font-semibold text-fg tracking-tight select-none press shadow-2xs"
                  aria-label="Download CV"
                >
                  <FileText
                    className="h-3.5 w-3.5 text-fg-subtle transition-colors duration-150 group-hover:text-gold"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span>Download CV</span>
                </a>
              </div>
            ) : null}

            
            <SlingButton
              onSend={toggle}
              ariaLabel={themeLabel}
              size={38}
              strokeWidth={2}
              padColor="var(--sl-c-pad)"
              iconColor="var(--sl-c-icon)"
              accentColor="var(--gold)"
              wellColor="var(--sl-c-well)"
              bandColor="var(--sl-c-band)"
              shadow="var(--sl-c-shadow)"
              flight={70}
              particles={8}
              className="group"
            >
              
              <Sun
                className="hidden h-4.5 w-4.5 text-fg transition-transform duration-300 group-hover:rotate-12 group-hover:text-gold dark:block"
                strokeWidth={2.2}
                aria-hidden="true"
              />
              <Moon
                className="h-4.5 w-4.5 text-fg transition-transform duration-300 group-hover:rotate-12 group-hover:text-gold dark:hidden"
                strokeWidth={2.2}
                aria-hidden="true"
              />
            </SlingButton>
          </div>
        </nav>
      </header>
      <MobileBottomNav activeSection={active} />
    </>
  );
}

export default SiteNav;
