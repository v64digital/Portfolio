import { useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { SiFacebook, SiGithub, SiTelegram } from "react-icons/si";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { VariableProximity } from "@/components/ui/VariableProximity";
import { NAV_LINKS, PROFILE } from "@/content/portfolio";
import { CV_HREF } from "@/lib/cv-link";
import { useLocalTime } from "@/lib/use-local-time";
import { Reveal, SECTION } from "./Reveal";

const FOCUS =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)]";

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };
  const icon =
    "absolute h-4 w-4 transition-[opacity,transform] duration-150 ease-[var(--ease-out)]";
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Email address copied" : `Copy email address ${PROFILE.email}`}
      className={`btn-apple btn-apple-secondary relative grid h-11 w-11 shrink-0 place-items-center rounded-full text-fg-muted hover:text-fg ${FOCUS}`}
    >
      <Copy
        className={`${icon} ${copied ? "scale-75 opacity-0" : "opacity-100"}`}
        strokeWidth={1.5}
        aria-hidden="true"
      />
      <Check
        className={`${icon} text-fg ${copied ? "opacity-100" : "scale-75 opacity-0"}`}
        strokeWidth={2}
        aria-hidden="true"
      />
      <span aria-live="polite" className="sr-only">
        {copied ? "Copied" : ""}
      </span>
    </button>
  );
}


function Row({
  icon,
  tint,
  label,
  note,
  href,
  external,
  value,
  linkLabel,
  action,
  trailing,
}: {
  icon: ReactNode;
  tint: string;
  label: string;
  note: string;
  href: string;
  external?: boolean;
  value: ReactNode;
  linkLabel?: string;
  action: string;
  trailing?: ReactNode;
}) {
  return (
    <li
      className="contact-row group/row relative flex items-center gap-4 px-5 py-4"
      style={{ "--c": tint } as CSSProperties}
    >
      <span
        aria-hidden="true"
        className="contact-channel-tile squircle [--r:12px] grid h-11 w-11 shrink-0 place-items-center text-white"
      >
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[12.5px] text-fg-subtle">
          {label} <span className="text-fg-subtle/70">· {note}</span>
        </span>
        <a
          href={href}
          {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
          {...(linkLabel ? { "aria-label": linkLabel } : {})}
          className={`block truncate text-[16.5px] font-semibold tracking-[-0.01em] text-fg after:absolute after:inset-0 after:rounded-[inherit] after:content-[''] ${FOCUS}`}
        >
          {value}
        </a>
      </span>
      {trailing ? <span className="relative z-10">{trailing}</span> : null}
      <span
        aria-hidden="true"
        className="contact-row-action hidden items-center gap-1 rounded-full border border-line-strong px-3 py-1 text-[12.5px] font-medium text-fg-muted sm:inline-flex"
      >
        {action}
        <ArrowUpRight strokeWidth={1.75} className="h-3.5 w-3.5" />
      </span>
    </li>
  );
}



const FORMSPARK_ENDPOINT = "https://submit-form.com/pqyIEbg3K";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Status = "idle" | "sending" | "sent" | "error";

function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const nameError = submitted && !name.trim() ? "Add your name so I know who's writing." : "";
  const emailError =
    submitted && !EMAIL_RE.test(email.trim()) ? "Add an email so I can reply to you." : "";
  const messageError = submitted && !message.trim() ? "Write a short message first." : "";

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (!name.trim() || !EMAIL_RE.test(email.trim()) || !message.trim()) return;

    setStatus("sending");
    try {
      const res = await fetch(FORMSPARK_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `Portfolio message from ${name.trim()}`,
          _replyto: email.trim(),
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });
      if (!res.ok) throw new Error("send failed");
      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
      setSubmitted(false);
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div
        className="contact-card squircle [--r:26px] flex h-full flex-col items-center justify-center gap-4 p-7 text-center"
        role="status"
      >
        <span
          aria-hidden="true"
          className="grid h-14 w-14 place-items-center rounded-full bg-[#174a8b] text-white"
        >
          <Check className="h-7 w-7" strokeWidth={2.25} />
        </span>
        <p className="text-[20px] font-semibold tracking-[-0.02em] text-fg">
          Message sent. Thank you!
        </p>
        <p className="max-w-[26em] text-[14px] text-fg-muted">
          Your message is on its way. I’ll reply to the email you gave me.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className={`btn-apple btn-apple-secondary mt-2 inline-flex h-11 items-center rounded-full px-5 text-[14px] font-medium ${FOCUS}`}
        >
          Send another
        </button>
      </div>
    );
  }

  const field = "field h-11 border-transparent px-3.5 text-[16px] sm:text-[15px]";
  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="contact-card squircle [--r:26px] flex h-full flex-col gap-4 p-7"
    >
      <div>
        <p className="text-[20px] font-semibold tracking-[-0.02em] text-fg">Send me a message</p>
        <p className="mt-1 text-[13.5px] text-fg-subtle">
          It comes straight to my inbox, and I’ll reply by email.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="contact-name">Name</Label>
          <Input
            id="contact-name"
            name="name"
            autoComplete="name"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={field}
            aria-invalid={nameError ? true : undefined}
            aria-describedby={nameError ? "contact-name-error" : undefined}
          />
          {nameError ? (
            <p id="contact-name-error" className="text-[13px] text-destructive">
              {nameError}
            </p>
          ) : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="contact-email">Email</Label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={field}
            aria-invalid={emailError ? true : undefined}
            aria-describedby={emailError ? "contact-email-error" : undefined}
          />
          {emailError ? (
            <p id="contact-email-error" className="text-[13px] text-destructive">
              {emailError}
            </p>
          ) : null}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2">
        <Label htmlFor="contact-message">Message</Label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          placeholder="What would you like to talk about?"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={messageError ? true : undefined}
          aria-describedby={messageError ? "contact-message-error" : undefined}
          className="field min-h-[132px] flex-1 w-full resize-none px-3.5 py-3 text-[16px] leading-[1.55] text-fg placeholder:text-fg-subtle sm:text-[15px]"
        />
        {messageError ? (
          <p id="contact-message-error" className="text-[13px] text-destructive">
            {messageError}
          </p>
        ) : null}
      </div>
      {status === "error" ? (
        <p role="alert" className="text-[13px] text-destructive">
          Something went wrong and the message didn’t send. Please try again, or email me directly.
        </p>
      ) : null}
      <button
        type="submit"
        disabled={status === "sending"}
        className={`btn-apple btn-apple-primary group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-7 text-[15px] font-medium disabled:opacity-70 ${FOCUS}`}
      >
        {status === "sending" ? "Sending…" : "Send message"}
        <Send
          className="h-4 w-4 transition-transform duration-150 ease-[var(--ease-out)] group-hover:-translate-y-px group-hover:translate-x-0.5"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </button>
    </form>
  );
}

export function Contact() {
  const time = useLocalTime(PROFILE.timezone);
  const hasCv = CV_HREF !== "#" && CV_HREF !== "";
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section ref={sectionRef} id="contact" aria-labelledby="contact-title" className={SECTION}>
      
      <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <Reveal>
            <h2
              id="contact-title"
              className="max-w-full sm:max-w-[12em] text-[32px] min-[390px]:text-[40px] sm:text-[60px] lg:text-[76px] font-semibold leading-[1.08] sm:leading-[1] tracking-[-0.035em] sm:tracking-[-0.045em] text-fg"
            >
              <span className="sr-only">My inbox is always open.</span>
              <span aria-hidden="true">
                <VariableProximity
                  label="My inbox is always open."
                  fromFontVariationSettings="'wght' 560"
                  toFontVariationSettings="'wght' 860"
                  containerRef={sectionRef}
                  radius={140}
                  falloff="gaussian"
                />
              </span>
            </h2>
          </Reveal>
        </div>
        <Reveal index={2} className="slide-from-right">
          <div className="contact-card squircle [--r:22px] w-full max-w-[280px] sm:w-[264px] p-5">
            <p className="inline-flex items-center gap-2 text-[13px] font-medium text-fg">
              <span
                aria-hidden="true"
                className="about-live-dot relative h-2 w-2 rounded-full bg-[#174a8b]"
              />
              Available for full-time work
            </p>
            <p className="mt-4 font-mono text-[34px] font-medium leading-none tabular-nums tracking-[-0.02em] text-fg">
              {time ?? "--:--"}
            </p>
            <p className="mt-2 flex items-center gap-1.5 text-[12.5px] text-fg-subtle">
              <MapPin aria-hidden="true" strokeWidth={1.75} className="h-3.5 w-3.5" />
              Nigeria · {PROFILE.timezoneLabel} (UTC+1)
            </p>
          </div>
        </Reveal>
      </div>

      <div className="mt-12 grid gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        
        <Reveal index={3} className="slide-from-left">
          <div className="contact-card squircle [--r:26px] h-full overflow-hidden">
            <div className="flex items-baseline justify-between border-b border-line px-6 pb-3 pt-5">
              <p className="text-[17px] font-semibold tracking-[-0.015em] text-fg">Reach me</p>
              <p className="text-[12.5px] text-fg-subtle">Pick whatever suits you</p>
            </div>
            <ul className="divide-y divide-[var(--line)] p-1.5">
              <Row
                icon={<Mail className="h-5 w-5" strokeWidth={1.75} />}
                tint="#174a8b"
                label="Email"
                note="best for project enquiries"
                href={`mailto:${PROFILE.email}`}
                value={PROFILE.email}
                action="Write"
                trailing={<CopyEmail />}
              />
              <Row
                icon={<SiTelegram className="h-5 w-5" />}
                tint="#174a8b"
                label="Telegram"
                note="fastest reply"
                href={PROFILE.telegram}
                external
                value={PROFILE.telegramHandle}
                linkLabel={`Telegram: ${PROFILE.telegramHandle}`}
                action="Chat"
              />
              <Row
                icon={<Phone className="h-5 w-5" strokeWidth={1.75} />}
                tint="#174a8b"
                label="Phone"
                note="call or text"
                href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                value={PROFILE.phone}
                action="Call"
              />
              <Row
                icon={<SiFacebook className="h-5 w-5" />}
                tint="#174a8b"
                label="Facebook"
                note="say hi"
                href={PROFILE.facebook}
                external
                value={PROFILE.facebookHandle}
                linkLabel={`Facebook: ${PROFILE.facebookHandle}`}
                action="Message"
              />
              <Row
                icon={<SiGithub className="h-5 w-5" />}
                tint="#174a8b"
                label="GitHub"
                note="read my code"
                href={PROFILE.github}
                external
                value={PROFILE.githubHandle}
                linkLabel={`github.com/${PROFILE.githubHandle}`}
                action="Visit"
              />
              {hasCv ? (
                <Row
                  icon={<FileText className="h-5 w-5" strokeWidth={1.75} />}
                  tint="#66788d"
                  label="Résumé"
                  note="one-page PDF"
                  href={CV_HREF}
                  external
                  value="Download CV"
                  action="Get"
                />
              ) : null}
            </ul>
          </div>
        </Reveal>
        <Reveal index={4} className="slide-from-right">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-line bg-surface-1/60 overflow-hidden">
      
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-[260px] w-full max-w-[900px] bg-[radial-gradient(ellipse_at_bottom,color-mix(in_oklab,var(--gold)_12%,transparent)_0%,transparent_70%)] opacity-70"
      />

      <div className="mx-auto max-w-[1180px] px-5 sm:px-6 pt-14 pb-32 sm:pb-14">
        
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 lg:gap-12">
          
          <div className="md:col-span-6 flex flex-col items-start">
            <a
              href="#home"
              aria-label={`${PROFILE.name}, back to top`}
              className="inline-flex items-center gap-2 select-none group"
            >
              <span className="nav-wordmark font-poster text-[22px] font-extrabold uppercase leading-none tracking-[0.14em] text-fg transition-opacity group-hover:opacity-80">
                {PROFILE.shortName}
              </span>
            </a>

            <p className="mt-3.5 max-w-[42ch] text-[14.5px] leading-[1.6] text-fg-muted">
              Senior web developer in Nigeria, leading nine production service sites for V64
              Digital. I build fast, responsive websites with clear content and reliable enquiry
              flows.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface-2/80 px-3 py-1.5 text-[12.5px] font-medium text-fg shadow-2xs">
              <span
                aria-hidden="true"
                className="about-live-dot relative h-2 w-2 rounded-full bg-[#174a8b]"
              />
              <span>Available for Full-time Roles</span>
            </div>
          </div>

          
          <div className="md:col-span-3">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-fg-subtle">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-fg-muted transition-colors hover:text-fg hover:underline underline-offset-4"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          
          <div className="md:col-span-3">
            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-fg-subtle">
              Connect
            </p>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 text-fg-muted transition-colors hover:text-fg hover:underline underline-offset-4"
                >
                  <Mail className="h-4 w-4 text-fg-subtle" />
                  <span>Email me</span>
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-fg-muted transition-colors hover:text-fg hover:underline underline-offset-4"
                >
                  <SiTelegram className="h-4 w-4 text-fg-subtle" />
                  <span>Telegram</span>
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-fg-muted transition-colors hover:text-fg hover:underline underline-offset-4"
                >
                  <SiGithub className="h-4 w-4 text-fg-subtle" />
                  <span>GitHub</span>
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-fg-muted transition-colors hover:text-fg hover:underline underline-offset-4"
                >
                  <SiFacebook className="h-4 w-4 text-fg-subtle" />
                  <span>Facebook</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 text-fg-muted transition-colors hover:text-fg hover:underline underline-offset-4"
                >
                  <Phone className="h-4 w-4 text-fg-subtle" />
                  <span>{PROFILE.phone}</span>
                </a>
              </li>
              {CV_HREF ? (
                <li>
                  <a
                    href={CV_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-fg-muted transition-colors hover:text-fg hover:underline underline-offset-4"
                  >
                    <FileText className="h-4 w-4 text-fg-subtle" />
                    <span>Download CV (PDF)</span>
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        
        <div className="mt-12 border-t border-line pt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-[13px] text-fg-subtle">
          <p>
            © {currentYear} {PROFILE.name}. Built in Nigeria · Part of{" "}
            <a
              href={PROFILE.v64}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-fg hover:underline underline-offset-4"
            >
              V64 Digital
            </a>
            .
          </p>

          <div className="flex items-center gap-4">
            <Link to="/design-system" className="transition-colors hover:text-fg">
              Design system
            </Link>
            <span aria-hidden="true" className="h-3 w-px bg-line-strong" />
            <a
              href="#home"
              className="group inline-flex items-center gap-1.5 transition-colors hover:text-fg"
            >
              <span>Back to top</span>
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform duration-150 ease-[var(--ease-out)] group-hover:-translate-y-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
