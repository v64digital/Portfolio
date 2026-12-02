import { useEffect, useRef, useState, type AnchorHTMLAttributes, type ReactNode } from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import Lanyard from "@/components/ui/Lanyard";
import {
  drawBadgeBack,
  drawBadgeFront,
  getCachedBadgeFaces,
  preloadBadgeFaces,
} from "@/lib/badge-faces";
import { PROFILE } from "@/content/portfolio";
import { ASSETS } from "@/lib/assets";
import { CV_HREF, getCvLinkProps } from "@/lib/cv-link";
import { useLocalTime } from "@/lib/use-local-time";
import { useTheme } from "@/lib/use-theme";
import { ArrowUpRight, Check, Copy, FileText, Mail, Move, Phone } from "lucide-react";
import { SiFacebook, SiGithub, SiTelegram } from "react-icons/si";

interface ProfileModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const FOCUS =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)]";


const GOAL = PROFILE.goal;


function Tile({ className, children }: { className: string; children: ReactNode }) {
  return (
    <span
      aria-hidden="true"
      className={`squircle [--r:9px] grid h-8 w-8 shrink-0 place-items-center ${className}`}
    >
      {children}
    </span>
  );
}

const ROW =
  "flex min-h-10.5 w-full items-center gap-3.5 px-4 py-1 text-left transition-colors duration-150 lg:[@media(max-height:780px)]:min-h-[38px] lg:[@media(max-height:780px)]:py-0.5";

function RowText({ label, value, mono = false }: { label: string; value: string; mono?: boolean }) {
  return (
    <span className="flex min-w-0 flex-1 flex-col">
      <span className="text-[12px] leading-tight text-fg-subtle">{label}</span>
      <span
        className={`mt-0.5 truncate text-[14px] leading-tight text-fg ${
          mono ? "font-mono tabular-nums tracking-[0.01em]" : "font-medium tracking-[-0.01em]"
        }`}
      >
        {value}
      </span>
    </span>
  );
}

function LinkRow({
  href,
  external = false,
  linkProps,
  label,
  value,
  mono,
  tile,
}: {
  href: string;
  external?: boolean;
  linkProps?: AnchorHTMLAttributes<HTMLAnchorElement>;
  label: string;
  value: string;
  mono?: boolean;
  tile: ReactNode;
}) {
  return (
    <li>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...linkProps}
        className={`group ${ROW} hover:bg-surface-1 ${FOCUS} focus-visible:-outline-offset-2`}
      >
        {tile}
        <RowText label={label} value={value} mono={mono ?? false} />
        <ArrowUpRight
          aria-hidden="true"
          strokeWidth={1.75}
          className="h-4 w-4 shrink-0 text-fg-subtle transition-transform duration-200 ease-[var(--ease-out)] group-hover:-translate-y-px group-hover:translate-x-px motion-reduce:transition-none"
        />
      </a>
    </li>
  );
}

export function ProfileModal({ open, onOpenChange }: ProfileModalProps) {
  const { dark } = useTheme();
  const time = useLocalTime(PROFILE.timezone);
  const [copied, setCopied] = useState(false);
  const [faces, setFaces] = useState<{ front: string; back: string } | null>(() =>
    getCachedBadgeFaces(),
  );
  const [lanyardVisible, setLanyardVisible] = useState(false);
  const [mobileTab, setMobileTab] = useState<"profile" | "badge">("profile");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  
  
  useEffect(() => {
    const run = () => {
      preloadBadgeFaces()
        .then(setFaces)
        .catch(() => {});
    };
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(run, { timeout: 2500 })
      : window.setTimeout(run, 1000);
    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
    };
  }, []);

  useEffect(() => {
    if (!open) {
      setLanyardVisible(false);
      return;
    }
    setMobileTab("profile");
    preloadBadgeFaces()
      .then(setFaces)
      .catch(() => {});
    
    
    const t = window.setTimeout(() => {
      setLanyardVisible(true);
    }, 320);
    return () => window.clearTimeout(t);
  }, [open]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const hasCv = CV_HREF !== "#" && CV_HREF !== "";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="squircle [--r:26px] w-[94vw] max-w-[1040px] h-[min(90dvh,820px)] lg:h-[min(780px,calc(100dvh-1.5rem))] gap-0 overflow-hidden border-[var(--edge)] bg-surface-2 p-0 transform-gpu will-change-[transform,opacity]">
        <DialogDescription className="sr-only">
          Goal, personal details and contact options for {PROFILE.name}, with an interactive lanyard
          badge that shows the same card as the home page.
        </DialogDescription>

        <div className="flex h-full w-full flex-col lg:flex-row overflow-hidden">
          
          <div className="flex shrink-0 items-center justify-between border-b border-line bg-surface-1 px-4 py-2.5 pr-14 lg:hidden">
            <div className="inline-flex rounded-full border border-line bg-surface-2 p-0.5 shadow-2xs">
              <button
                type="button"
                onClick={() => setMobileTab("profile")}
                className={`rounded-full px-3.5 py-1 text-[12px] font-semibold transition-all ${
                  mobileTab === "profile"
                    ? "bg-fg text-bg shadow-xs"
                    : "text-fg-muted hover:text-fg"
                }`}
              >
                Overview & Reach
              </button>
              <button
                type="button"
                onClick={() => setMobileTab("badge")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[12px] font-semibold transition-all ${
                  mobileTab === "badge" ? "bg-fg text-bg shadow-xs" : "text-fg-muted hover:text-fg"
                }`}
              >
                <span>3D Badge</span>
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              </button>
            </div>
          </div>

          
          <div
            className={`relative select-none items-center justify-center overflow-hidden border-b border-line bg-surface-1 lg:w-[40%] lg:border-b-0 lg:border-r ${
              mobileTab === "badge" ? "flex flex-1 h-full w-full" : "hidden lg:flex lg:h-full"
            }`}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_28%,var(--glow),transparent_72%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 shadow-[inset_0_0_80px_rgba(15, 53, 104, 0.12)] dark:shadow-[inset_0_0_90px_rgba(15, 53, 104, 0.55)]"
            />

            {open && faces && lanyardVisible ? (
              
              <div className="relative h-full w-full cursor-grab active:cursor-grabbing motion-safe:animate-in motion-safe:fade-in motion-safe:duration-500">
                <Lanyard
                  frontImage={faces.front}
                  backImage={faces.back}
                  cardColor="#09254a"
                  finish="satin"
                  holder
                  
                  holderColor={dark ? "#dbe6f1" : "#66788d"}
                  strapLength={0.55}
                  strapColor="#09254a"
                  strapWidth={0.55}
                  metal={dark ? "gold" : "silver"}
                  gravity={1.1}
                  damping={0.48}
                  elasticity={0.45}
                  breeze={0.35}
                  interactive={true}
                  intro="drop"
                />
              </div>
            ) : null}

            <div
              className={`pointer-events-none absolute inset-x-0 bottom-4 z-10 flex flex-col items-center gap-2 px-4 transition-opacity duration-300 ${
                lanyardVisible ? "opacity-100" : "opacity-0"
              }`}
            >
              <span className="glass-pill inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[12px] text-fg-muted shadow-xs">
                <Move aria-hidden="true" strokeWidth={1.75} className="h-3.5 w-3.5" />
                Drag to swing · flick to flip
              </span>
              <button
                type="button"
                onClick={() => setMobileTab("profile")}
                className="pointer-events-auto btn-apple skeuo-key inline-flex lg:hidden h-8 items-center gap-1.5 rounded-full px-3.5 text-[11.5px] font-medium shadow-xs"
              >
                <span>Back to Overview & Contact</span>
                <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>
          </div>

          
          <div
            className={`min-h-0 w-full flex-col overflow-y-auto p-4.5 sm:p-7 lg:w-[60%] lg:px-9 lg:py-6 lg:[@media(max-height:780px)]:py-5 ${
              mobileTab === "profile" ? "flex flex-1 h-full" : "hidden lg:flex"
            }`}
          >
            
            <div className="lg:hidden mb-4 flex items-center justify-between rounded-[16px] border border-line bg-surface-1 p-3 shadow-2xs">
              <div className="flex items-center gap-2.5">
                <div className="relative h-10 w-8 shrink-0 overflow-hidden rounded-[7px] border border-line/60 bg-[#09254a] shadow-xs">
                  <img
                    src={ASSETS.profile.photo}
                    alt=""
                    className="h-full w-full object-cover object-top opacity-90"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[12.5px] font-semibold text-fg">Interactive 3D Badge</p>
                  <p className="text-[11px] text-fg-muted">Real-time swinging physics & flip</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileTab("badge")}
                className="btn-apple skeuo-key inline-flex h-8 items-center gap-1 rounded-full px-3 text-[11.5px] font-medium"
              >
                <span>Open 3D</span>
                <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pr-0 lg:pr-10">
              <span className="glass-pill inline-flex h-8 items-center gap-2 rounded-full pl-3 pr-3.5 text-[12.5px] sm:text-[13px] font-medium text-fg">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-gold" />
                Available for Full-time Work
              </span>
              <span className="inline-flex items-center gap-1.5 text-[12px] sm:text-[12.5px] text-fg-subtle">
                Local time
                <span className="skeuo-well rounded-[6px] px-1.5 py-0.5 font-mono text-[12px] sm:text-[12.5px] tabular-nums text-fg">
                  {time ?? "--:--"}
                </span>
                {PROFILE.timezoneLabel}
              </span>
            </div>

            <DialogTitle className="mt-3 sm:mt-3.5 text-[28px] sm:text-[32px] font-semibold leading-[1.05] tracking-[-0.03em] text-fg">
              {PROFILE.name}
            </DialogTitle>
            <p className="mt-1 text-[14px] sm:text-[14.5px] text-fg-muted">
              {PROFILE.role} · V64 Digital
            </p>

            
            <figure className="mt-2.5 sm:mt-3 shrink-0">
              <blockquote className="text-pretty text-[13px] sm:text-[13.5px] leading-[1.5] tracking-[-0.005em] text-fg">
                <span
                  aria-hidden="true"
                  className="mr-0.5 font-serif text-[15px] leading-none text-gold"
                >
                  “
                </span>
                {GOAL.includes("real-world") ? (
                  <>
                    {GOAL.split("real-world")[0]}
                    <span className="whitespace-nowrap">real-world</span>
                    {GOAL.split("real-world")[1]}
                  </>
                ) : (
                  GOAL
                )}
                <span
                  aria-hidden="true"
                  className="ml-0.5 font-serif text-[15px] leading-none text-gold"
                >
                  ”
                </span>
              </blockquote>
            </figure>

            
            <section aria-labelledby="profile-details" className="mt-3.5 sm:mt-4 shrink-0">
              <h3
                id="profile-details"
                className="text-[11px] font-semibold uppercase tracking-[0.08em] text-fg-subtle"
              >
                Details
              </h3>
              <div className="id-datapage squircle [--r:16px] relative mt-1.5 px-4 sm:px-5 py-3">
                <span
                  aria-hidden="true"
                  className="card-holo absolute bottom-3.5 right-3.5 sm:bottom-4 sm:right-4 grid h-8 w-8 place-items-center rounded-[8px]"
                >
                  <span className="font-poster text-[9px] font-extrabold tracking-[-0.04em] text-[#09254a]/55">
                    V64
                  </span>
                </span>
                <dl className="grid grid-cols-1 gap-y-2.5 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-x-6">
                  <div className="min-w-0">
                    <dt className="text-[11px] sm:text-[11.5px] text-fg-subtle">Address</dt>
                    <dd className="mt-0.5 text-[13.5px] sm:text-[14px] font-medium leading-snug tracking-[-0.01em] text-fg">
                      {PROFILE.address}
                    </dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-[11px] sm:text-[11.5px] text-fg-subtle">Working hours</dt>
                    <dd className="mt-0.5 font-mono text-[13px] sm:text-[13.5px] tabular-nums text-fg">
                      {PROFILE.timezoneLabel} · UTC+1
                    </dd>
                  </div>
                  <div className="col-span-1 sm:col-span-2 min-w-0 pr-8 sm:pr-10">
                    <dt className="text-[11px] sm:text-[11.5px] text-fg-subtle">Languages</dt>
                    <dd className="mt-0.5 flex flex-wrap gap-x-4 gap-y-0.5 text-[13.5px] sm:text-[14px] leading-snug text-fg">
                      <span>
                        <span className="font-medium">English</span>{" "}
                        <span className="text-fg-muted">· professional</span>
                      </span>
                    </dd>
                  </div>
                </dl>
              </div>
            </section>

            
            <h3 className="mt-3.5 sm:mt-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-fg-subtle">
              Reach me
            </h3>
            <ul className="tactile squircle [--r:16px] mt-1.5 grid shrink-0 divide-y divide-[var(--line)] overflow-hidden">
              <li className={`${ROW} hover:bg-surface-1`}>
                <Tile className="icon-tile">
                  <Mail className="h-4 w-4" strokeWidth={1.75} />
                </Tile>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className={`min-w-0 flex-1 rounded-sm ${FOCUS}`}
                  aria-label={`Email ${PROFILE.email}`}
                >
                  <RowText label="Email" value={PROFILE.email} />
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className={`btn-apple skeuo-key inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3 text-[12.5px] font-medium ${FOCUS}`}
                >
                  {copied ? (
                    <Check aria-hidden="true" strokeWidth={2.25} className="h-3.5 w-3.5" />
                  ) : (
                    <Copy aria-hidden="true" strokeWidth={1.75} className="h-3.5 w-3.5" />
                  )}
                  <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
                </button>
              </li>
              <LinkRow
                href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                label="Phone"
                value={PROFILE.phone}
                mono
                tile={
                  <Tile className="skeuo-gloss bg-[#174a8b] text-white">
                    <Phone className="h-4 w-4 fill-white" strokeWidth={1.5} />
                  </Tile>
                }
              />
              <LinkRow
                href={PROFILE.telegram}
                external
                label="Telegram"
                value={PROFILE.telegramHandle}
                tile={
                  <Tile className="skeuo-gloss bg-[#174a8b] text-white">
                    <SiTelegram className="h-[18px] w-[18px]" />
                  </Tile>
                }
              />
              <LinkRow
                href={PROFILE.github}
                external
                label="GitHub"
                value={`github.com/${PROFILE.githubHandle}`}
                tile={
                  <Tile className="skeuo-gloss bg-[#174a8b] text-white">
                    <SiGithub className="h-4 w-4" />
                  </Tile>
                }
              />
              <LinkRow
                href={PROFILE.facebook}
                external
                label="Facebook"
                value={PROFILE.facebookHandle}
                tile={
                  <Tile className="skeuo-gloss bg-[#174a8b] text-white">
                    <SiFacebook className="h-4 w-4" />
                  </Tile>
                }
              />
              {hasCv ? (
                <LinkRow
                  href={CV_HREF}
                  linkProps={getCvLinkProps()}
                  label="Résumé"
                  value="Download CV (PDF)"
                  tile={
                    <Tile className="icon-tile-light text-fg">
                      <FileText className="h-4 w-4" strokeWidth={1.75} />
                    </Tile>
                  }
                />
              ) : null}
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default ProfileModal;
