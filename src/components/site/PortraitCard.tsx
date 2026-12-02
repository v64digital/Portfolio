import { useRef, useState, type MouseEvent } from "react";
import { ArrowUpRight, Phone } from "lucide-react";
import { SiTelegram } from "react-icons/si";
import { GlareHover } from "@/components/ui/GlareHover";
import { PROFILE } from "@/content/portfolio";
import { ASSETS } from "@/lib/assets";
import { TELEGRAM_QR } from "@/assets/telegram-qr";
import { preloadBadgeFaces } from "@/lib/badge-faces";

const FOCUS_ON_PHOTO =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";


const NAVY = "#09254a";

const CONTACTS = [
  {
    label: "Phone",
    value: PROFILE.phone,
    href: `tel:${PROFILE.phone.replace(/\s+/g, "")}`,
    Icon: Phone,
    external: false,
    
    brand: "phone",
  },
  {
    label: "Telegram",
    value: PROFILE.telegramHandle,
    href: PROFILE.telegram,
    Icon: SiTelegram,
    external: true,
    
    brand: "telegram",
  },
] as const;


const KEY_FLIP =
  "sr-only focus:not-sr-only focus:absolute focus:right-3 focus:top-3 focus:z-10 focus:rounded-full focus:bg-[#0b1b2b]/60 focus:px-3 focus:py-1.5 focus:text-[12.5px] focus:font-medium focus:text-white focus:outline-2 focus:outline-offset-2 focus:outline-white";


const FACE_SWAP = "[transition:visibility_0s_linear_350ms] motion-reduce:[transition:none]";


export function PortraitCard({ onView }: { onView: () => void }) {
  const [flipped, setFlipped] = useState(false);
  const frontFlip = useRef<HTMLButtonElement>(null);
  const backFlip = useRef<HTMLButtonElement>(null);

  const flip = (toBack: boolean, fromKeyboard: boolean) => {
    setFlipped(toBack);
    if (!fromKeyboard) return;
    
    
    
    const target = toBack ? backFlip : frontFlip;
    const start = performance.now();
    const tryFocus = () => {
      target.current?.focus({ preventScroll: true });
      if (document.activeElement !== target.current && performance.now() - start < 1200) {
        window.setTimeout(tryFocus, 40);
      }
    };
    window.setTimeout(tryFocus, 0);
  };

  
  const onCardClick = (e: MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    flip(!flipped, false);
  };

  return (
    <div
      onClick={onCardClick}
      onPointerEnter={preloadBadgeFaces}
      title={flipped ? "Click to flip back" : "Click to flip"}
      className="card-portrait-shadow relative h-[410px] w-full max-w-[276px] sm:max-w-[280px] cursor-pointer select-none rounded-[24px] perspective-[1400px]"
    >
      <div
        className={`relative h-full w-full transform-3d transition-transform duration-[700ms] ease-[var(--ease-in-out)] motion-reduce:transition-none ${
          flipped ? "rotate-y-180" : ""
        }`}
      >
        
        <div
          className={`absolute inset-0 backface-hidden ${FACE_SWAP} ${flipped ? "invisible" : "visible"}`}
          inert={flipped}
        >
          <button
            ref={frontFlip}
            type="button"
            onClick={() => flip(true, true)}
            className={KEY_FLIP}
          >
            Flip card
          </button>
          <CardFront onView={onView} />
        </div>

        <div
          className={`absolute inset-0 rotate-y-180 backface-hidden ${FACE_SWAP} ${flipped ? "visible" : "invisible"}`}
          inert={!flipped}
        >
          <button
            ref={backFlip}
            type="button"
            onClick={() => flip(false, true)}
            className={KEY_FLIP}
          >
            Flip back
          </button>
          <CardBack />
        </div>
      </div>
    </div>
  );
}


const CARD_DATA = [
  { label: "Role", value: PROFILE.role, mono: false },
  { label: "Email", value: PROFILE.email, mono: false },
  { label: "Phone", value: PROFILE.phone, mono: true },
  { label: "GitHub", value: `github.com/${PROFILE.githubHandle}`, mono: false },
] as const;

function CardBack() {
  return (
    <div className="card-stock card-portrait-shadow relative flex h-full w-full flex-col overflow-hidden rounded-[24px] text-left text-white">
      
      <div aria-hidden="true" className="card-magstripe mt-3 h-8.5 w-full shrink-0" />

      
      <div className="px-4 pt-2">
        <div className="card-sigpanel relative h-11 overflow-hidden rounded-[4px]">
          <img
            src={ASSETS.profile.signature}
            alt={`${PROFILE.shortName} signature mark`}
            width={1024}
            height={683}
            decoding="async"
            draggable={false}
            
            className="absolute left-1/2 top-1/2 h-[82px] w-auto max-w-none -translate-x-1/2 -translate-y-[48%] -rotate-2 mix-blend-multiply"
          />
        </div>
        <p className="mt-1 text-[9px] tracking-[0.03em] text-white/50">Authorized signature</p>
      </div>

      
      <div className="mt-2.5 flex items-start justify-between gap-2.5 px-4">
        <dl className="grid min-w-0 gap-y-2">
          {CARD_DATA.map(({ label, value, mono }) => (
            <div key={label} className="min-w-0">
              <dt className="text-[8.5px] font-medium uppercase leading-none tracking-[0.08em] text-white/55">
                {label}
              </dt>
              <dd
                className={`skeuo-engrave mt-0.5 truncate text-[10.5px] leading-tight text-white/90 ${
                  mono
                    ? "font-mono tabular-nums tracking-[0.02em]"
                    : "font-medium tracking-[-0.005em]"
                }`}
              >
                {value}
              </dd>
            </div>
          ))}
        </dl>

        <figure className="m-0 flex shrink-0 flex-col items-center">
          <div className="rounded-[8px] bg-[#f5f9fd] p-1 shadow-[inset_0_1px_2px_rgba(15, 53, 104, 0.15),0_1px_0_rgba(255, 255, 255, 0.06)]">
            
            <svg
              viewBox={`-2 -2 ${TELEGRAM_QR.size + 4} ${TELEGRAM_QR.size + 4}`}
              role="img"
              aria-label={`QR code: Telegram ${PROFILE.telegramHandle}`}
              className="block h-[60px] w-[60px]"
              shapeRendering="crispEdges"
            >
              <path d={TELEGRAM_QR.path} fill="#09254a" />
            </svg>
          </div>
          <figcaption className="mt-1 inline-flex items-center gap-1 text-[9px] tracking-[0.02em] text-white/60">
            <SiTelegram aria-hidden="true" className="h-2.5 w-2.5 text-[#174a8b]" />
            Scan for Telegram
          </figcaption>
        </figure>
      </div>

      
      <p className="skeuo-engrave mx-4 mt-3 border-t border-white/10 pt-2.5 text-[9.5px] leading-[1.45] text-white/65">
        Senior web developer building and leading the nine V64digital service sites. Based in
        Nigeria.
      </p>

      
      <div className="mt-auto flex items-end justify-between gap-2 px-4 pb-3.5">
        <p className="text-[10.5px] font-medium tracking-[0.01em] text-white/70 [text-shadow:0_-1px_0_rgba(15, 53, 104, 0.55)]">
          Nine service sites · V64 Digital
        </p>
        <div
          aria-hidden="true"
          className="card-holo grid h-8.5 w-8.5 shrink-0 place-items-center rounded-[8px]"
        >
          <span className="font-poster text-[10px] font-extrabold tracking-[-0.04em] text-[#09254a]/55">
            V64
          </span>
        </div>
      </div>
    </div>
  );
}

function CardFront({ onView }: { onView: () => void }) {
  return (
    <GlareHover
      width="100%"
      height="410px"
      borderRadius="24px"
      mode="hover"
      variant="streak"
      glareColor="#ffffff"
      glareOpacity={0.5}
      glareSize={30}
      softness={0.6}
      glareAngle={-45}
      blendMode="screen"
      rimGlint={true}
      transitionDuration={650}
      background={NAVY}
      className="card-portrait-shadow max-w-[276px] sm:max-w-[280px]"
    >
      <figure className="absolute inset-0 m-0 whitespace-normal text-left">
        <img
          src={ASSETS.profile.photo}
          alt={`Portrait of ${PROFILE.name}`}
          width={680}
          height={850}
          decoding="async"
          
          className="absolute inset-x-0 top-0 h-[352px] w-full object-cover object-top [mask-image:linear-gradient(to_bottom,#0b1b2b_82%,transparent_100%)]"
        />

        
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_0_1px_rgba(255, 255, 255, 0.08)]"
        />

        <figcaption className="contents">
          
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2.5 px-4 pb-4 text-white">
            <ul className="flex min-w-0 flex-col">
              {CONTACTS.map(({ label, value, href, Icon, external, brand }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    aria-label={`${label}: ${value}${external ? " (opens in a new tab)" : ""}`}
                    className={`group inline-flex min-h-5.5 items-center gap-1.5 rounded-md text-[12.5px] font-medium tracking-[-0.01em] tabular-nums transition-colors duration-150 hover:text-white/75 ${FOCUS_ON_PHOTO}`}
                  >
                    {brand === "telegram" ? (
                      
                      
                      <span
                        aria-hidden="true"
                        className="relative grid h-3.5 w-3.5 shrink-0 place-items-center"
                      >
                        <span className="absolute inset-[2.5px] rounded-full bg-white" />
                        <Icon className="relative h-3.5 w-3.5 text-[#174a8b]" />
                      </span>
                    ) : (
                      <span
                        aria-hidden="true"
                        className="grid h-3.5 w-3.5 shrink-0 place-items-center skeuo-gloss rounded-full bg-[#174a8b]"
                      >
                        <Icon className="h-2 w-2 fill-white text-white" strokeWidth={1.5} />
                      </span>
                    )}
                    <span className="truncate">{value}</span>
                  </a>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={onView}
              onPointerEnter={preloadBadgeFaces}
              onFocus={preloadBadgeFaces}
              className={`card-glass-btn group inline-flex h-9 shrink-0 items-center gap-1 rounded-full pl-3.5 pr-3 text-[12.5px] font-semibold tracking-[-0.01em] text-white ${FOCUS_ON_PHOTO}`}
            >
              View profile
              <ArrowUpRight
                aria-hidden="true"
                strokeWidth={2.25}
                className="h-3.5 w-3.5 opacity-80 transition-[transform,opacity] duration-200 ease-[var(--ease-out)] group-hover:-translate-y-px group-hover:translate-x-px group-hover:opacity-100 motion-reduce:transition-none"
              />
            </button>
          </div>
        </figcaption>
      </figure>
    </GlareHover>
  );
}
