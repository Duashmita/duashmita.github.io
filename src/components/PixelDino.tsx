import { useEffect, useRef, useState } from "react";

import duckSheet from "@/assets/duck/duck-sheet.png";

/* ---------------------------------------------------------------------------
   The runner is a pixel duck made in Aseprite (src/assets/duck/duck.aseprite).
   duck-sheet.png is its export: 3 frames of 26 x 22 px side by side
   (run a, run b, flap). Edit the .aseprite and re-export to change him.
   Cacti are still drawn from a small text grid below.
   ------------------------------------------------------------------------- */
const FRAMES = { a: 0, b: 1, air: 2 } as const;
const DW = 26, DH = 22;
const CACTUS = [
  "..##..",
  "..##.#",
  "#.##.#",
  "#.####",
  "####..",
  "..##..",
  "..##..",
  "..##..",
  "..##..",
];

type Pose = keyof typeof FRAMES;

/** Turn a text grid into crisp SVG pixels, one colour per character. */
const Pixels = ({ rows, pal }: { rows: string[]; pal: Record<string, string> }) => (
  <>
    {rows.flatMap((row, y) =>
      [...row].map((ch, x) =>
        ch === "." || !pal[ch] ? null : <rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill={pal[ch]} />,
      ),
    )}
  </>
);

/** One frame of the duck sheet, scaled up with crisp pixels. */
export const DinoSprite = ({ pose = "a", size = 64 }: { pose?: Pose; size?: number }) => {
  const scale = size / DW;
  return (
    <span
      aria-hidden="true"
      className="block"
      style={{
        width: size,
        height: DH * scale,
        backgroundImage: `url(${duckSheet})`,
        backgroundSize: `${DW * 3 * scale}px ${DH * scale}px`,
        backgroundPosition: `${-FRAMES[pose] * DW * scale}px 0`,
        imageRendering: "pixelated",
      }}
    />
  );
};

export const CactusSprite = ({ size = 24, color = "currentColor" }: { size?: number; color?: string }) => (
  <svg viewBox="0 0 6 9" width={size} height={(size * 9) / 6} shapeRendering="crispEdges" aria-hidden="true">
    <Pixels rows={CACTUS} pal={{ "#": color }} />
  </svg>
);

/* Shared scroll state: position, and a run cycle that only ticks while the
   page is actually scrolling (the dino stands still when you stop). */
const useScrollRun = () => {
  const [y, setY] = useState(0);
  const [moving, setMoving] = useState(false);
  const timer = useRef<number>();
  useEffect(() => {
    const on = () => {
      setY(window.scrollY);
      setMoving(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setMoving(false), 140);
    };
    on();
    setMoving(false);
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);
  // swap legs every 22 px of scrolling
  const step: Pose = moving && Math.floor(y / 22) % 2 ? "b" : "a";
  return { y, step };
};

/** Height of a jump over an obstacle: a parabola that is `h` high when the dino
 *  is right above it and 0 once it is `reach` px away on either side. */
const arc = (dx: number, reach: number, h: number) =>
  Math.abs(dx) >= reach ? 0 : h * (1 - (dx / reach) ** 2);

/* ---------------------------------------------------------------------------
   HeroRun: the big dino on the hero's ground line. Scrolling the hero moves
   him right; he jumps the cactus on the way. Click him to hop in place.
   ------------------------------------------------------------------------- */
export const HeroRun = () => {
  const { y, step } = useScrollRun();
  const box = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(800);
  const [hop, setHop] = useState(false);
  useEffect(() => {
    const m = () => box.current && setW(box.current.offsetWidth);
    m(); window.addEventListener("resize", m);
    return () => window.removeEventListener("resize", m);
  }, []);

  const small = w < 640;
  const D = small ? 78 : 130;                       // duck width in px
  const q = Math.min(1, y / (small ? 260 : 420));  // progress through the hero
  const x = w * (0.52 + 0.46 * q);                  // dino centre, runs off to the right
  const cactusX = w * 0.8;
  const lift = arc(x - cactusX, D * 0.95, D * 0.95);
  const pose: Pose = lift > 2 ? "air" : step;

  return (
    <div ref={box} className="pointer-events-none absolute inset-x-0 bottom-0 h-40 md:h-56" aria-hidden="true">
      {/* ground line with a few pebbles */}
      <div className="absolute inset-x-0 bottom-3 h-[2px] bg-primary-foreground/35" />
      <div className="absolute bottom-0 inset-x-0 h-3 opacity-40"
        style={{ backgroundImage: "radial-gradient(hsl(var(--primary-foreground)) 1px, transparent 1.5px)", backgroundSize: "37px 9px" }} />
      <div className="absolute bottom-3" style={{ left: cactusX - (small ? 14 : 22) }}>
        <CactusSprite size={small ? 28 : 44} color="hsl(var(--primary-foreground) / 0.75)" />
      </div>
      <button
        type="button"
        onClick={() => { setHop(true); window.setTimeout(() => setHop(false), 520); }}
        className="pointer-events-auto absolute bottom-3"
        style={{ left: x - D / 2, transform: `translateY(${-lift}px)`, opacity: q >= 1 ? 0 : 1, transition: "opacity .3s" }}
        aria-label="Make the duck jump"
      >
        {/* inner span carries the click hop so it doesn't fight the scroll lift */}
        <span className={`block ${hop ? "dino-hop" : ""}`}>
          <DinoSprite pose={hop ? "air" : pose} size={D} />
        </span>
      </button>
    </div>
  );
};

/* ---------------------------------------------------------------------------
   ScrollRunner: once you leave the hero, a small dino runs along the bottom
   of the screen as a reading-progress bar. Each cactus is a section of the
   page; he jumps it as you scroll past, and clicking a cactus goes there.
   ------------------------------------------------------------------------- */
export const ScrollRunner = ({ sections }: { sections: { id: string; label: string }[] }) => {
  const { y, step } = useScrollRun();
  const [marks, setMarks] = useState<{ id: string; label: string; f: number }[]>([]);
  const [w, setW] = useState(1000);

  // Where each section starts, as a fraction of the scrollable height.
  useEffect(() => {
    const measure = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setW(window.innerWidth);
      setMarks(sections.flatMap((s) => {
        const el = document.getElementById(s.id);
        if (!el) return [];
        const top = el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.4;
        return [{ ...s, f: Math.min(1, Math.max(0, top / max)) }];
      }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    return () => ro.disconnect();
  }, [sections]);

  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const p = Math.min(1, y / max);
  const pad = 28, track = w - pad * 2, D = w < 640 ? 34 : 42;
  const x = pad + p * track;
  // jump whichever cactus is closest
  const lift = Math.max(0, ...marks.map((m) => arc(x - (pad + m.f * track), D * 1.1, D * 0.9)));
  const pose: Pose = lift > 1 ? "air" : step;
  const shown = y > 360;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 h-14 pointer-events-none transition-opacity duration-500"
      style={{ opacity: shown ? 1 : 0 }}
      aria-hidden={!shown}
    >
      <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-background via-background/70 to-transparent" />
      <div className="absolute bottom-2 h-px bg-border" style={{ left: pad, right: pad }} />
      {/* the part already run is drawn in the accent colour */}
      <div className="absolute bottom-2 h-px bg-primary" style={{ left: pad, width: p * track }} />
      {marks.map((m) => (
        <button
          key={m.id}
          type="button"
          tabIndex={shown ? 0 : -1}
          onClick={() => document.getElementById(m.id)?.scrollIntoView({ behavior: "smooth" })}
          className="group pointer-events-auto absolute bottom-2 text-muted-foreground hover:text-primary"
          style={{ left: pad + m.f * track - 8 }}
          aria-label={`Go to ${m.label}`}
        >
          <CactusSprite size={16} />
          <span className="absolute bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-popover px-2 py-0.5 font-mono text-[11px] text-foreground opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            {m.label}
          </span>
        </button>
      ))}
      <div className="absolute bottom-2 text-primary" style={{ left: x - D / 2, transform: `translateY(${-lift}px)` }}>
        <DinoSprite pose={pose} size={D} />
      </div>
    </div>
  );
};
