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
   HeroRun: just the hero's ground line. The duck standing on it is drawn by
   ScrollRunner (one fixed-position duck for the whole page), which finds this
   line through its id.
   ------------------------------------------------------------------------- */
export const HeroRun = () => (
  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 md:h-36" aria-hidden="true">
    {/* ground line with a few pebbles */}
    <div id="hero-ground" className="absolute inset-x-0 bottom-3 h-[2px] bg-primary-foreground/35" />
    <div className="absolute bottom-0 inset-x-0 h-3 opacity-40"
      style={{ backgroundImage: "radial-gradient(hsl(var(--primary-foreground)) 1px, transparent 1.5px)", backgroundSize: "37px 9px" }} />
  </div>
);

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t); // smoothstep

/* ---------------------------------------------------------------------------
   ScrollRunner: one duck for the whole page, always facing and running left.
   1. At the top he stands big on the hero's ground line, at the right.
   2. Scrolling the first few hundred px, he leaps off the hero in an arc and
      shrinks down onto the bottom bar, landing at its right end.
   3. From there the bar is a reading-progress track run right to left. Each
      cactus is a section of the page; he jumps it as you scroll past, and
      clicking a cactus goes there.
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

  const small = w < 640;
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const p = Math.min(1, y / max);
  const pad = 28, track = w - pad * 2;
  const right = w - pad;                    // the bar starts at the right end...
  const barX = right - p * track;           // ...and the duck runs left along it
  const Dsmall = small ? 34 : 42, Dbig = small ? 60 : 96;

  // leap progress: 0 = standing in the hero, 1 = landed on the bar
  const t = clamp01(y / (small ? 220 : 320));
  const e = ease(t);

  // bottom edge of the duck, in viewport px from the top
  const ground = document.getElementById("hero-ground")?.getBoundingClientRect().top ?? 0;
  const barY = window.innerHeight - 8;
  const startX = right - Dbig / 2 - (small ? 8 : 40);
  let x = lerp(startX, barX, e);
  let bottom = lerp(ground, barY, e) - Math.sin(Math.PI * t) * (small ? 90 : 140); // arc up, then down
  const D = lerp(Dbig, Dsmall, e);

  // once landed, jump whichever section cactus is closest
  let lift = 0;
  if (t >= 1) {
    lift = Math.max(0, ...marks.map((m) => arc(barX - (right - m.f * track), D * 1.1, D * 0.9)));
    x = barX;
    bottom = barY - lift;
  }
  const airborne = (t > 0 && t < 1) || lift > 1;
  const pose: Pose = airborne ? "air" : step;
  const H = (D * DH) / DW;

  return (
    <>
      {/* the bar: fades in as the duck lands on it */}
      <div
        className="fixed inset-x-0 bottom-0 z-40 h-14 pointer-events-none"
        style={{ opacity: e }}
        aria-hidden={t < 1}
      >
        <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-background via-background/70 to-transparent" />
        <div className="absolute bottom-2 h-px bg-border" style={{ left: pad, right: pad }} />
        {/* the part already run is drawn in the accent colour, growing from the right */}
        <div className="absolute bottom-2 h-px bg-primary" style={{ right: pad, width: p * track }} />
        {marks.map((m) => (
          <button
            key={m.id}
            type="button"
            tabIndex={t >= 1 ? 0 : -1}
            onClick={() => document.getElementById(m.id)?.scrollIntoView({ behavior: "smooth" })}
            className="group pointer-events-auto absolute bottom-2 text-muted-foreground hover:text-primary"
            style={{ left: right - m.f * track - 8 }}
            aria-label={`Go to ${m.label}`}
          >
            <CactusSprite size={16} />
            <span className="absolute bottom-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-popover px-2 py-0.5 font-mono text-[11px] text-foreground opacity-0 shadow transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              {m.label}
            </span>
          </button>
        ))}
      </div>

      {/* the duck, mirrored so he faces left (the way he runs) */}
      <div
        className="fixed left-0 top-0 z-40 pointer-events-none"
        style={{ transform: `translate(${x - D / 2}px, ${bottom - H}px) scaleX(-1)` }}
        aria-hidden="true"
      >
        <DinoSprite pose={pose} size={D} />
      </div>
    </>
  );
};
