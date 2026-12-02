import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import "./OrbitImages.css";


export type OrbitItem = string | ReactNode;

export interface OrbitImagesProps {
  images: OrbitItem[];
  shape?: "ellipse" | "circle";
  radiusX?: number;
  radiusY?: number;
  
  rotation?: number;
  
  duration?: number;
  itemSize?: number;
  
  depth?: number;
  showPath?: boolean;
  centerContent?: ReactNode;
  
  height?: number;
  className?: string;
  
  pauseOnHover?: boolean;
  
  alts?: string[];
}

const TAU = Math.PI * 2;

function place(angle: number, rx: number, ry: number, tilt: number, depth: number) {
  const x0 = Math.cos(angle) * rx;
  const y0 = Math.sin(angle) * ry;
  const c = Math.cos(tilt);
  const s = Math.sin(tilt);
  const x = x0 * c - y0 * s;
  const y = x0 * s + y0 * c;
  const front = (Math.sin(angle) + 1) / 2; 
  const scale = 1 - depth * 0.45 * (1 - front);
  const opacity = 1 - depth * 0.55 * (1 - front);
  return { x, y, scale, opacity, front };
}

function styleFor(p: ReturnType<typeof place>): CSSProperties {
  return {
    transform: `translate(-50%, -50%) translate3d(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px, 0) scale(${p.scale.toFixed(3)})`,
    opacity: Number(p.opacity.toFixed(3)),
    zIndex: p.front > 0.5 ? 3 : 1,
  };
}

export function OrbitImages({
  images,
  shape = "ellipse",
  radiusX = 340,
  radiusY = 80,
  rotation = -8,
  duration = 30,
  itemSize = 90,
  depth = 0.6,
  showPath = false,
  centerContent,
  height,
  className = "",
  alts,
  pauseOnHover = false,
}: OrbitImagesProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rx = radiusX;
  const ry = shape === "circle" ? radiusX : radiusY;
  const tilt = (rotation * Math.PI) / 180;
  const n = images.length;
  const stageH =
    height ?? Math.ceil(2 * Math.max(ry, Math.abs(rx * Math.sin(tilt))) + itemSize * 1.6);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || n === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let last = performance.now();
    let phase = 0;
    let visible = true;
    let isHovered = false;
    let isHeld = false;
    const isPaused = () => isHovered || isHeld;

    const onEnter = () => {
      isHovered = true;
    };
    const onLeave = () => {
      isHovered = false;
    };
    const onDown = () => {
      isHeld = true;
    };
    const onUp = () => {
      isHeld = false;
    };

    if (pauseOnHover) {
      root.addEventListener("pointerenter", onEnter);
      root.addEventListener("pointerleave", onLeave);
      root.addEventListener("pointerdown", onDown);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
    }

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!isPaused()) phase = (phase + (dt / duration) * TAU) % TAU;
      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        const p = place(phase + (i / n) * TAU, rx, ry, tilt, depth);
        el.style.transform = styleFor(p).transform as string;
        el.style.opacity = String(p.opacity.toFixed(3));
        el.style.zIndex = p.front > 0.5 ? "3" : "1";
      });
      raf = visible ? requestAnimationFrame(frame) : 0;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
      if (visible && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(root);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      if (pauseOnHover) {
        root.removeEventListener("pointerenter", onEnter);
        root.removeEventListener("pointerleave", onLeave);
        root.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
      }
    };
  }, [n, rx, ry, tilt, depth, duration, pauseOnHover]);

  return (
    <div
      ref={rootRef}
      className={`orbit-images ${className}`.trim()}
      style={{ height: stageH, "--orbit-item": `${itemSize}px` } as CSSProperties}
    >
      {showPath ? (
        <svg
          className="orbit-images__path"
          aria-hidden="true"
          viewBox="-400 -250 800 500"
          overflow="visible"
        >
          
          <ellipse
            cx="0"
            cy="0"
            rx={rx}
            ry={ry}
            transform={`rotate(${rotation})`}
            className="orbit-images__track-underlay"
          />
          
          <ellipse
            cx="0"
            cy="0"
            rx={rx}
            ry={ry}
            transform={`rotate(${rotation})`}
            className="orbit-images__ellipse"
          />
        </svg>
      ) : null}

      {centerContent ? <div className="orbit-images__center">{centerContent}</div> : null}

      {images.map((item, i) => {
        const p = place((i / n) * TAU, rx, ry, tilt, depth);
        return (
          <div
            key={i}
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
            className="orbit-images__item"
            style={styleFor(p)}
          >
            {typeof item === "string" ? (
              <img src={item} alt={alts?.[i] ?? ""} draggable={false} decoding="async" />
            ) : (
              item
            )}
          </div>
        );
      })}
    </div>
  );
}

export default OrbitImages;
