import { useEffect, useRef, useState } from "react";
import { AblationForest, DiversityBars, FlickerScope, LoopBars, MemoryWalk } from "./ProjectViz";

/* ---------------------------------------------------------------------------
   Interactive media for the project rows. Each project row shows one of:
     image    – a still; figures get a hover magnifier
     video    – a looping clip that plays only while on screen
     switch   – one clip with buttons that swap the version, keeping the time
     wipe     – two synced clips with a draggable divider
     gallery  – a few stills that cross-fade, with clickable dots
   Videos come from the post pages under public/, so nothing is duplicated.
   ------------------------------------------------------------------------- */
export type Media =
  | { kind: "video"; src: string; poster?: string; caption?: [string, string] }
  | { kind: "switch"; options: { label: string; src: string }[]; poster?: string }
  | { kind: "wipe"; left: { label: string; src: string }; right: { label: string; src: string } }
  | { kind: "gallery"; images: { src: string; alt: string }[]; figure?: boolean }
  | { kind: "viz"; name: keyof typeof VIZ };

// data-driven visualisers (see ProjectViz.tsx)
const VIZ = { memwalk: MemoryWalk, forest: AblationForest, flicker: FlickerScope, diversity: DiversityBars, loops: LoopBars };

const frame = "w-full rounded-lg border border-border overflow-hidden bg-black";

/** Play a video only while it is on screen (and never under reduced motion). */
const useAutoplay = (refs: React.RefObject<HTMLVideoElement>[]) => {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => {
      refs.forEach((r) => {
        const v = r.current;
        if (!v) return;
        if (e.isIntersecting && !reduced) v.play().catch(() => {});
        else v.pause();
      });
    }, { threshold: 0.35 });
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, [refs]);
  return box;
};

const Clip = ({ m }: { m: Extract<Media, { kind: "video" }> }) => {
  const v = useRef<HTMLVideoElement>(null);
  const [refs] = useState(() => [v]);
  const box = useAutoplay(refs);
  return (
    <div ref={box} className={`relative ${frame}`}>
      <video ref={v} src={m.src} poster={m.poster} muted loop playsInline preload="metadata" className="block w-full" />
      {m.caption && (
        <div className="pointer-events-none absolute inset-x-0 top-2 flex justify-between px-2">
          {m.caption.map((c) => (
            <span key={c} className="rounded-full bg-black/65 px-2.5 py-0.5 font-mono text-[11px] text-white">{c}</span>
          ))}
        </div>
      )}
    </div>
  );
};

/** Buttons swap the clip; the new one starts where the old one was. */
const Switch = ({ m }: { m: Extract<Media, { kind: "switch" }> }) => {
  const v = useRef<HTMLVideoElement>(null);
  const [refs] = useState(() => [v]);
  const box = useAutoplay(refs);
  const [i, setI] = useState(0);
  const pick = (n: number) => {
    const el = v.current;
    if (!el || n === i) return;
    const t = el.currentTime, playing = !el.paused;
    el.src = m.options[n].src;
    el.addEventListener("loadedmetadata", () => { el.currentTime = t; if (playing) el.play().catch(() => {}); }, { once: true });
    setI(n);
  };
  return (
    <div ref={box} className="space-y-2">
      <div className={frame}>
        <video ref={v} src={m.options[0].src} poster={m.poster} muted loop playsInline preload="metadata" className="block w-full" />
      </div>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Version">
        {m.options.map((o, n) => (
          <button
            key={o.label}
            type="button"
            onClick={() => pick(n)}
            aria-pressed={n === i}
            className={`rounded-full border px-3 py-1 text-xs transition-colors ${
              n === i ? "border-primary bg-primary/15 text-primary" : "border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
};

/** Two clips stacked; drag (or hover with a mouse) to move the divider. */
const Wipe = ({ m }: { m: Extract<Media, { kind: "wipe" }> }) => {
  const a = useRef<HTMLVideoElement>(null), b = useRef<HTMLVideoElement>(null);
  const [refs] = useState(() => [a, b]);
  const box = useAutoplay(refs);
  const [p, setP] = useState(50);
  const down = useRef(false);
  // keep the right clip locked to the left one
  useEffect(() => {
    let id = 0;
    const tick = () => {
      if (a.current && b.current && Math.abs(a.current.currentTime - b.current.currentTime) > 0.08) b.current.currentTime = a.current.currentTime;
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, []);
  const move = (e: React.PointerEvent) => {
    if (!down.current && e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    setP(Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100)));
  };
  return (
    <div
      ref={box}
      className={`relative select-none cursor-ew-resize touch-pan-y ${frame}`}
      onPointerDown={(e) => { down.current = true; e.currentTarget.setPointerCapture(e.pointerId); move(e); }}
      onPointerUp={() => (down.current = false)}
      onPointerMove={move}
    >
      <video ref={a} src={m.left.src} muted loop playsInline preload="metadata" className="block w-full" />
      <video ref={b} src={m.right.src} muted loop playsInline preload="metadata"
        className="absolute inset-0 h-full w-full" style={{ clipPath: `inset(0 0 0 ${p}%)` }} />
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white" style={{ left: `${p}%` }} />
      <div className="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-full border-2 border-white bg-black/60 font-mono text-xs text-white"
        style={{ left: `${p}%` }}>‹›</div>
      <span className="pointer-events-none absolute left-2 top-2 rounded-full bg-black/65 px-2.5 py-0.5 font-mono text-[11px] text-white">{m.left.label}</span>
      <span className="pointer-events-none absolute right-2 top-2 rounded-full bg-black/65 px-2.5 py-0.5 font-mono text-[11px] text-white">{m.right.label}</span>
    </div>
  );
};

/** Stills that cross-fade every few seconds; hover pauses, dots jump. */
const Gallery = ({ m }: { m: Extract<Media, { kind: "gallery" }> }) => {
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % m.images.length), 3200);
    return () => window.clearInterval(t);
  }, [hold, m.images.length]);
  return (
    <div
      className={`relative w-full rounded-lg border border-border overflow-hidden ${m.figure ? "bg-white" : "bg-muted"}`}
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
    >
      {/* the first image sets the height; the rest sit on top of it */}
      {m.images.map((im, n) => (
        <img
          key={im.src}
          src={im.src}
          alt={im.alt}
          loading="lazy"
          className={`w-full transition-opacity duration-700 ${n === 0 ? "relative" : "absolute inset-0 h-full"} ${
            m.figure ? "object-contain p-3" : "object-cover"
          } ${n === i ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5">
        {m.images.map((im, n) => (
          <button
            key={im.src}
            type="button"
            onClick={() => setI(n)}
            aria-label={`Show image ${n + 1}`}
            className={`h-2 rounded-full transition-all ${n === i ? "w-6 bg-primary" : "w-2 bg-foreground/40 hover:bg-foreground/70"}`}
          />
        ))}
      </div>
    </div>
  );
};

/** A still image; figures get a round magnifier that follows the pointer. */
export const LensImage = ({ src, alt, figure }: { src: string; alt: string; figure?: boolean }) => {
  const [lens, setLens] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const [aspect, setAspect] = useState(1); // natural width / height, read on load
  const Z = 2.4, R = 85;
  const img = (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onLoad={(e) => setAspect(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight)}
      className={`w-full rounded-lg border border-border transition-transform duration-500 ${
        figure ? "bg-white p-3 max-h-[340px] object-contain mx-auto" : "hover:scale-[1.015]"
      }`}
    />
  );
  if (!figure) return img;
  return (
    <div
      className="relative cursor-zoom-in"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setLens({ x: e.clientX - r.left, y: e.clientY - r.top, w: r.width, h: r.height });
      }}
      onPointerLeave={() => setLens(null)}
    >
      {img}
      {lens && (() => {
        // object-contain inside 12px padding: work out where the picture really sits
        const w0 = lens.w - 24, h0 = lens.h - 24;
        const dw = Math.min(w0, h0 * aspect), dh = dw / aspect;
        const ox = 12 + (w0 - dw) / 2, oy = 12 + (h0 - dh) / 2;
        return (
          <div
            className="pointer-events-none absolute rounded-full border-2 border-primary shadow-xl bg-white bg-no-repeat"
            style={{
              width: R * 2, height: R * 2, left: lens.x - R, top: lens.y - R,
              backgroundImage: `url(${src})`,
              backgroundSize: `${dw * Z}px ${dh * Z}px`,
              backgroundPosition: `${-((lens.x - ox) * Z - R)}px ${-((lens.y - oy) * Z - R)}px`,
            }}
          />
        );
      })()}
    </div>
  );
};

export const ProjectMedia = ({ media }: { media: Media }) => {
  switch (media.kind) {
    case "video": return <Clip m={media} />;
    case "switch": return <Switch m={media} />;
    case "wipe": return <Wipe m={media} />;
    case "gallery": return <Gallery m={media} />;
    case "viz": { const V = VIZ[media.name]; return <V />; }
  }
};
