
"use client";

import { useEffect, useId, useRef, useState, type ReactNode, type CSSProperties } from "react";
import { Archive, RotateCcw, Check } from "lucide-react";

import "./FuseButton.css";

const LINE = [{ transform: "scaleX(1)" }, { transform: "scaleX(0)" }];
const OUTLINE = [{ strokeDashoffset: 0 }, { strokeDashoffset: -1 }];
const SIZES = {
  sm: { height: 36, font: 13, icon: 14, px: 16 },
  md: { height: 42, font: 14, icon: 16, px: 18 },
  lg: { height: 50, font: 15, icon: 18, px: 24 },
};

export default function FuseButton({
  label = "Archive",
  undoLabel = "Undo",
  doneLabel = "Archived",
  icon,
  undoIcon,
  doneIcon,
  color = "#dbe6f1",
  background = "#09254a",
  fuseColor = "#174a8b",
  size = "md",
  radius = 22,
  undoWindow = 4000,
  fuse = "outline",
  fuseThickness = 1.5,
  crossfadeMs = 200,
  commitOn = "press",
  pauseOnHover = true,
  settle = "reset",
  disabled = false,
  onCommit,
  onUndo,
  onFuseEnd,
  onPhaseChange,
  className = "",
  type = "button",
  href,
  target,
  rel,
  download,
  style,
}) {
  const [phase, setPhase] = useState("idle");
  const [instant, setInstant] = useState(false);
  const rootRef = useRef(null);
  const idleRef = useRef(null);
  const undoRef = useRef(null);
  const lineRef = useRef(null);
  const rimRef = useRef(null);
  const anim = useRef(null);
  const pause = useRef({ hover: false, hidden: false, canHoverPause: false });
  const lastInput = useRef("pointer");
  const windowRef = useRef(undoWindow);
  const latest = useRef({ commitOn, settle });
  latest.current = {
    onCommit,
    onUndo,
    onFuseEnd,
    onPhaseChange,
    commitOn,
    settle,
    href,
    target,
    rel,
  };
  const statusId = useId();
  const preset = SIZES[size] || SIZES.md;

  const go = (next) => {
    setInstant(lastInput.current === "keyboard");
    setPhase(next);
    latest.current.onPhaseChange?.(next);
  };

  const syncPlayState = () => {
    const a = anim.current;
    if (!a) return;
    const { hover, hidden } = pause.current;
    if ((pauseOnHover && hover) || hidden) {
      if (a.playState === "running") a.pause();
    } else if (a.playState === "paused") {
      a.play();
    }
  };

  const light = (from = 0) => {
    const el = fuse === "outline" ? rimRef.current : lineRef.current;
    if (!el) return;
    anim.current?.cancel();
    const a = el.animate(fuse === "outline" ? OUTLINE : LINE, {
      duration: windowRef.current,
      easing: "linear",
      fill: "forwards",
    });
    if (from) a.currentTime = from;
    a.onfinish = () => {
      const l = latest.current;
      l.onFuseEnd?.();
      if (l.commitOn === "fuseEnd") l.onCommit?.("fuseEnd");
      if (l.href && typeof window !== "undefined") {
        window.open(l.href, l.target || "_blank", l.rel || "noopener,noreferrer");
      }
      lastInput.current = "pointer";
      go(l.settle === "stay" ? "settled" : "idle");
    };
    anim.current = a;
    syncPlayState();
  };

  const arm = () => {
    if (disabled || phase !== "idle") return;
    windowRef.current = undoWindow;
    light();
    pause.current.canHoverPause = false;
    pause.current.hover = false;
    if (commitOn === "press") onCommit?.("press");
    go("armed");
  };

  const undo = () => {
    if (phase !== "armed") return;
    const a = anim.current;
    if (a) {
      a.onfinish = null;
      a.pause();
    }
    onUndo?.();
    go("idle");
  };

  useEffect(() => {
    const inside = rootRef.current?.contains(document.activeElement);
    if (phase === "armed") undoRef.current?.focus({ preventScroll: true });
    else if (inside)
      (phase === "idle" ? idleRef.current : rootRef.current)?.focus({ preventScroll: true });
  }, [phase]);

  useEffect(() => {
    const onVisibility = () => {
      pause.current.hidden = document.hidden;
      syncPlayState();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      anim.current?.cancel();
    };
    
  }, []);

  useEffect(() => {
    const a = anim.current;
    if (!a || phase !== "armed") return;
    light(Number(a.currentTime) || 0);
    
  }, [fuse]);

  useEffect(() => {
    if (pauseOnHover) return;
    pause.current.hover = false;
    syncPlayState();
    
  }, [pauseOnHover]);

  const handlePointerDown = (e) => {
    lastInput.current = "pointer";
    const pressable = phase === "armed" || (phase === "idle" && !disabled);
    if (e.button === 0 && pressable && rootRef.current) rootRef.current.dataset.pressed = "";
  };
  const release = () => {
    if (rootRef.current) delete rootRef.current.dataset.pressed;
  };
  const handlePointerEnter = (e) => {
    if (pauseOnHover && e.pointerType === "mouse" && pause.current.canHoverPause) {
      pause.current.hover = true;
      syncPlayState();
    }
  };
  const handlePointerLeave = (e) => {
    release();
    if (e.pointerType !== "mouse") return;
    if (pauseOnHover) {
      pause.current.canHoverPause = true;
      pause.current.hover = false;
      syncPlayState();
    }
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") lastInput.current = "keyboard";
    if (e.key === "Escape" && phase === "armed") {
      e.preventDefault();
      lastInput.current = "keyboard";
      undo();
    }
  };

  const actionIcon = icon ?? <Archive size={preset.icon} strokeWidth={1.8} />;
  const activeUndoIcon = undoIcon ?? <RotateCcw size={preset.icon} strokeWidth={2} />;
  const activeDoneIcon = doneIcon ?? <Check size={preset.icon} strokeWidth={2.2} />;
  const line = <i ref={lineRef} className="fuse-button__fuse" aria-hidden="true" />;

  const IdleComponent = href ? "a" : "button";
  const idleProps = href
    ? {
        href,
        target,
        rel: rel || (target === "_blank" ? "noopener noreferrer" : undefined),
        download,
        role: "link",
      }
    : {
        type,
        disabled,
      };

  return (
    <span
      ref={rootRef}
      tabIndex={-1}
      className={`fuse-button${className ? ` ${className}` : ""}`}
      data-phase={phase}
      data-fuse={fuse}
      data-instant={instant ? "" : undefined}
      aria-disabled={phase === "settled" || undefined}
      style={{
        "--fb-ink": color,
        "--fb-bg": background,
        "--fb-fuse": fuseColor,
        "--fb-fuse-h": `${fuseThickness}px`,
        "--fb-radius": `${radius}px`,
        "--fb-fade": `${crossfadeMs}ms`,
        "--fb-h": `${preset.height}px`,
        "--fb-fs": `${preset.font}px`,
        "--fb-icon": `${preset.icon}px`,
        "--fb-px": `${preset.px}px`,
        ...style,
      }}
      onPointerDown={handlePointerDown}
      onPointerUp={release}
      onPointerCancel={release}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onKeyDown={handleKeyDown}
    >
      <IdleComponent
        ref={idleRef}
        {...idleProps}
        className="fuse-button__face fuse-button__idle"
        inert={phase !== "idle"}
        onClick={(e) => {
          if (href) {
            e.preventDefault();
          }
          arm();
        }}
      >
        <span className="fuse-button__icon" aria-hidden="true">
          {actionIcon}
        </span>
        <span>{label}</span>
      </IdleComponent>
      <button
        ref={undoRef}
        type="button"
        className="fuse-button__face fuse-button__undo"
        aria-describedby={statusId}
        aria-keyshortcuts="Escape"
        inert={phase !== "armed"}
        onClick={undo}
      >
        <span className="fuse-button__icon fuse-button__icon--undo" aria-hidden="true">
          {activeUndoIcon}
        </span>
        <span>{undoLabel}</span>
        {fuse !== "outline" ? line : null}
      </button>
      <span className="fuse-button__face fuse-button__settled" inert={phase !== "settled"}>
        <span className="fuse-button__icon" aria-hidden="true">
          {activeDoneIcon}
        </span>
        <span>{doneLabel}</span>
      </span>
      {fuse === "outline" ? (
        <svg className="fuse-button__rim" aria-hidden="true">
          <rect ref={rimRef} pathLength="1" />
        </svg>
      ) : null}
      <span className="fuse-button__status" id={statusId} role="status" aria-live="polite">
        {phase === "idle" ? "" : doneLabel}
      </span>
    </span>
  );
}
