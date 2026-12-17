import { useEffect, useRef, useState } from "react";
import viz from "@/data/projectViz.json";

/* ---------------------------------------------------------------------------
   Data-driven visualisers for the project rows. All numbers come from the
   post pages (extracted into src/data/projectViz.json):
     MemoryWalk   – the world-model walk video + a live strip of which past
                    frames the model is reading at this moment
     AblationForest – every memory ablation's LPIPS change with its 95% CI
     FlickerScope – restyle video + per-frame flicker chart; hover scrubs
     DiversityBars – Qwen-Image: varied seeds vs varied noise words
     LoopBars     – Pewter: validation-loop rate before vs after
   ------------------------------------------------------------------------- */

const C = {
  primary: "hsl(var(--primary))", accent: "hsl(var(--accent))", mute: "hsl(var(--muted-foreground))",
  line: "hsl(var(--border))", pink: "#e5739a", green: "#6fcf97", ink: "hsl(var(--foreground))",
};
const pill = (on: boolean) =>
  `rounded-full border px-3 py-1 text-xs transition-colors ${
    on ? "border-primary bg-primary/15 text-primary" : "border-border text-muted-foreground hover:text-foreground"
  }`;
const panel = "rounded-lg border border-border bg-card/60 p-3";

/** Play/pause videos with visibility; returns a ref for the wrapper. */
const useInView = (onChange: (v: boolean) => void) => {
  const ref = useRef<HTMLDivElement>(null);
  const cb = useRef(onChange);
  cb.current = onChange;
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => cb.current(e.isIntersecting), { threshold: 0.3 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return ref;
};
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Re-render on every animation frame while `on` (to follow a playing video). */
const useFrame = (on: boolean) => {
  const [, set] = useState(0);
  useEffect(() => {
    if (!on) return;
    let id = 0;
    const t = () => { set((n) => n + 1); id = requestAnimationFrame(t); };
    id = requestAnimationFrame(t);
    return () => cancelAnimationFrame(id);
  }, [on]);
};

/* ======================= MG3: memory walk ======================= */
type Chunk = { s: number; e: number; leg: string; ctx: number[] | null; mem: number[][] };
const TRACE = viz.mg3.trace as Record<string, Chunk[]>;
const WALKS = [
  { key: "C0", label: "5 memories (released)" },
  { key: "C11", label: "8 memories" },
  { key: "C1", label: "no long-term memory" },
];
const WM = "/world-model-memory/media/";
const N_FRAMES = 697;

export const MemoryWalk = () => {
  const v = useRef<HTMLVideoElement>(null);
  const [cond, setCond] = useState("C0");
  const [visible, setVisible] = useState(false);
  const box = useInView((on) => {
    setVisible(on);
    if (!v.current) return;
    if (on && !reduced()) v.current.play().catch(() => {}); else v.current.pause();
  });
  useFrame(visible);

  const f = Math.min(N_FRAMES - 1, Math.floor((v.current?.currentTime ?? 0) * viz.mg3.fps));
  const chunk = TRACE[cond].find((c) => f >= c.s && f <= c.e) ?? TRACE[cond][0];
  const X = (fr: number) => (fr / N_FRAMES) * 100; // percent across the strip

  const pick = (k: string) => {
    const el = v.current;
    if (!el || k === cond) return;
    const t = el.currentTime, playing = !el.paused;
    el.src = `${WM}walk-${k}.mp4`;
    el.addEventListener("loadedmetadata", () => { el.currentTime = t; if (playing) el.play().catch(() => {}); }, { once: true });
    setCond(k);
  };
  // click the strip to jump the walk to that frame
  const seek = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    if (v.current) v.current.currentTime = ((e.clientX - r.left) / r.width) * N_FRAMES / viz.mg3.fps;
  };

  return (
    <div ref={box} className="space-y-2">
      <div className="relative rounded-lg border border-border overflow-hidden bg-black">
        <video ref={v} src={`${WM}walk-C0.mp4`} poster={`${WM}walk-C0.webp`} muted loop playsInline preload="metadata" className="block w-full" />
        <span className="absolute left-2 top-2 rounded-full bg-black/65 px-2.5 py-0.5 font-mono text-[11px] text-white">
          {chunk.leg === "back" ? "walking back ←" : chunk.leg === "forward" ? "walking out →" : "standing"} · frame {f}
        </span>
      </div>
      {/* memory strip: what the model is reading while it draws the current chunk */}
      <div className={panel}>
        <div className="relative h-9 cursor-pointer rounded bg-muted/60" onClick={seek} title="Click to jump">
          {chunk.ctx && (
            <div className="absolute inset-y-1 rounded-sm" style={{ left: `${X(chunk.ctx[0])}%`, width: `${Math.max(0.6, X(chunk.ctx[1] - chunk.ctx[0] + 1))}%`, background: C.green }} />
          )}
          {chunk.mem.map(([a, b], i) => (
            <div key={i} className="absolute inset-y-2 rounded-sm transition-all duration-300"
              style={{ left: `${X(a)}%`, width: `${Math.max(0.6, X(b - a + 1))}%`, background: a <= 4 ? C.accent : C.primary }} />
          ))}
          <div className="absolute inset-y-0 rounded-sm border border-dashed" style={{ left: `${X(chunk.s)}%`, width: `${X(chunk.e - chunk.s + 1)}%`, borderColor: C.ink, opacity: 0.5 }} />
          <div className="absolute inset-y-0 w-0.5 bg-foreground" style={{ left: `${X(f)}%` }} />
        </div>
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
          <span><i className="mr-1 inline-block h-2 w-2 rounded-sm" style={{ background: C.green }} />last 16 frames</span>
          <span><i className="mr-1 inline-block h-2 w-2 rounded-sm" style={{ background: C.primary }} />retrieved memories</span>
          <span><i className="mr-1 inline-block h-2 w-2 rounded-sm" style={{ background: C.accent }} />first view</span>
          <span>{chunk.mem.length ? `${chunk.mem.length} memory slots` : cond === "C1" ? "no long-term memory" : ""}</span>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Memory setting">
        {WALKS.map((w) => <button key={w.key} type="button" onClick={() => pick(w.key)} aria-pressed={cond === w.key} className={pill(cond === w.key)}>{w.label}</button>)}
      </div>
    </div>
  );
};

/* ======================= MG3: ablation forest plot ======================= */
type Cond = { key: string; name: string; desc: string; h: string; d: number; ci: number[]; ood: boolean };
export const AblationForest = () => {
  const [h, setH] = useState<"short" | "long">("short");
  const [hover, setHover] = useState<Cond | null>(null);
  const rows = (viz.mg3.conds as Cond[]).filter((c) => c.h === h).sort((a, b) => b.d - a.d);
  const lo = -0.05, hi = 0.24;
  const X = (d: number) => ((d - lo) / (hi - lo)) * 100;
  return (
    <div className={`${panel} space-y-3`}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-muted-foreground">mirror-test LPIPS change vs released model (95% CI)</span>
        <div className="flex gap-1.5">
          {(["short", "long"] as const).map((k) => (
            <button key={k} type="button" onClick={() => setH(k)} className={pill(h === k)}>{k} walks</button>
          ))}
        </div>
      </div>
      <div className="relative space-y-1" onMouseLeave={() => setHover(null)}>
        {/* zero line = no change from the released model */}
        <div className="absolute inset-y-0 w-px bg-foreground/40" style={{ left: `calc(40% + ${X(0) * 0.6}%)` }} />
        {rows.map((c) => (
          <div key={c.key} onMouseEnter={() => setHover(c)}
            className={`grid grid-cols-[40%_60%] items-center rounded px-1 py-0.5 text-xs transition-colors ${hover?.key === c.key ? "bg-primary/10" : ""}`}>
            <span className={`truncate pr-2 ${c.ood ? "text-muted-foreground italic" : "text-foreground"}`}>{c.name}</span>
            <span className="relative h-4">
              <span className="absolute top-1/2 h-0.5 -translate-y-1/2" style={{ left: `${X(c.ci[0])}%`, width: `${X(c.ci[1]) - X(c.ci[0])}%`, background: c.d < 0 ? C.green : C.pink }} />
              <span className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background"
                style={{ left: `${X(c.d)}%`, background: c.d < 0 ? C.green : C.pink }} />
            </span>
          </div>
        ))}
      </div>
      <p className="min-h-[2.5em] text-xs text-muted-foreground">
        {hover ? <><b className="text-foreground">{hover.d > 0 ? "+" : ""}{hover.d.toFixed(3)}</b> · {hover.desc}</> : "Right = worse memory. Green = better than released. Hover a row."}
      </p>
    </div>
  );
};

/* ======================= Restyle: flicker scope ======================= */
const FLICK = viz.flicker as Record<string, number[]>;
const STYLES = [
  { key: "raw", label: "raw sim", color: "#a7adb9" },
  { key: "style_1", label: "photoreal", color: "#6f8ff0" },
  { key: "style_2", label: "anime", color: "#e5739a" },
  { key: "style_3", label: "claymation", color: "#d4892c" },
];
const RD = "/robotdlss-restyle/media/";
export const FlickerScope = () => {
  const v = useRef<HTMLVideoElement>(null);
  const [s, setS] = useState("style_1");
  const [visible, setVisible] = useState(false);
  const box = useInView((on) => {
    setVisible(on);
    if (!v.current) return;
    if (on && !reduced()) v.current.play().catch(() => {}); else v.current.pause();
  });
  useFrame(visible);
  const N = FLICK.raw.length, max = 4; // clip the one 8.1 spike so the rest stays readable
  const f = Math.min(N - 1, Math.floor((v.current?.currentTime ?? 0) * 24));
  const path = (k: string) => FLICK[k].map((y, i) => `${i ? "L" : "M"}${(i / (N - 1)) * 300},${60 - (Math.min(y, max) / max) * 56}`).join("");
  const pick = (k: string) => {
    const el = v.current;
    if (!el || k === s) return;
    const t = el.currentTime, playing = !el.paused;
    el.src = `${RD}${k}.mp4`;
    el.addEventListener("loadedmetadata", () => { el.currentTime = t; if (playing) el.play().catch(() => {}); }, { once: true });
    setS(k);
  };
  const scrub = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    if (v.current) { v.current.pause(); v.current.currentTime = ((e.clientX - r.left) / r.width) * (N / 24); }
  };
  return (
    <div ref={box} className="space-y-2">
      <div className="rounded-lg border border-border overflow-hidden bg-black">
        <video ref={v} src={`${RD}style_1.mp4`} muted loop playsInline preload="metadata" className="block w-full" />
      </div>
      <div className={panel}>
        <div className="mb-1 flex justify-between text-[11px] text-muted-foreground">
          <span>background flicker per frame · hover to scrub</span><span>frame {f}</span>
        </div>
        <svg viewBox="0 0 300 62" preserveAspectRatio="none" className="h-24 w-full cursor-crosshair"
          onPointerMove={scrub} onPointerLeave={() => visible && !reduced() && v.current?.play().catch(() => {})}>
          {STYLES.map((st) => (
            <path key={st.key} d={path(st.key)} fill="none" stroke={st.color}
              strokeWidth={st.key === s ? 2 : 1} opacity={st.key === s ? 1 : 0.35} vectorEffect="non-scaling-stroke" />
          ))}
          <line x1={(f / (N - 1)) * 300} x2={(f / (N - 1)) * 300} y1="0" y2="62" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {STYLES.map((st) => (
          <button key={st.key} type="button" onClick={() => pick(st.key)} className={pill(st.key === s)}>
            <i className="mr-1.5 inline-block h-2 w-2 rounded-full" style={{ background: st.color }} />{st.label}
          </button>
        ))}
      </div>
    </div>
  );
};

/* ======================= Qwen-Image: diversity bars ======================= */
export const DiversityBars = () => {
  const [k, setK] = useState<"dino" | "clip">("dino");
  const [shown, setShown] = useState(false);
  const box = useInView((on) => on && setShown(true));
  const rows = viz.qwen[k] as [string, number, number][];
  const max = k === "dino" ? 1 : 0.5;
  return (
    <div ref={box} className={`${panel} space-y-3`}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-muted-foreground">how varied the images are (bigger = more varied)</span>
        <div className="flex gap-1.5">
          <button type="button" onClick={() => setK("dino")} className={pill(k === "dino")}>DINOv2</button>
          <button type="button" onClick={() => setK("clip")} className={pill(k === "clip")}>CLIP</button>
        </div>
      </div>
      {rows.map(([name, a, b]) => (
        <div key={name} className="grid grid-cols-[110px_1fr] items-center gap-2 text-xs">
          <span className="text-foreground">{name}</span>
          <div className="space-y-1">
            {[[a, C.primary], [b, C.pink]].map(([val, col], i) => (
              <div key={i} className="h-4 rounded bg-muted/60">
                <div className="flex h-full items-center justify-end rounded pr-1.5 font-mono text-[10px] text-background transition-all duration-700"
                  style={{ width: shown ? `${((val as number) / max) * 100}%` : "0%", background: col as string }}>
                  {(val as number).toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      <div className="flex gap-4 text-[11px] text-muted-foreground">
        <span><i className="mr-1 inline-block h-2 w-2 rounded-sm" style={{ background: C.primary }} />varied seeds</span>
        <span><i className="mr-1 inline-block h-2 w-2 rounded-sm" style={{ background: C.pink }} />varied noise words</span>
      </div>
    </div>
  );
};

/* ======================= Pewter: loop rate before / after ======================= */
export const LoopBars = () => {
  const [after, setAfter] = useState(false);
  const [shown, setShown] = useState(false);
  const box = useInView((on) => {
    if (!on) return;
    setShown(true);
    // play the change once when it first comes into view
    if (!reduced()) window.setTimeout(() => setAfter(true), 900);
  });
  const rate = after ? 46.3 : 78.7;
  return (
    <div ref={box} className={`${panel} space-y-4`}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-muted-foreground">validation-loop rate, 30+ scenarios</span>
        <div className="flex gap-1.5">
          <button type="button" onClick={() => setAfter(false)} className={pill(!after)}>before</button>
          <button type="button" onClick={() => setAfter(true)} className={pill(after)}>after fix</button>
        </div>
      </div>
      <div className="flex items-end gap-3">
        <span className="font-display text-5xl font-bold tabular-nums" style={{ color: after ? C.green : C.pink }}>{rate}%</span>
        <span className="pb-2 text-xs text-muted-foreground">{after ? "−41% loop errors" : "agent stuck asking questions"}</span>
      </div>
      <div className="h-5 rounded bg-muted/60">
        <div className="h-full rounded transition-all duration-1000" style={{ width: shown ? `${rate}%` : "0%", background: after ? C.green : C.pink }} />
      </div>
      {/* a row of 20 mini "runs": filled ones got stuck in the loop */}
      <div className="grid grid-cols-10 gap-1.5">
        {Array.from({ length: 20 }, (_, i) => (
          <span key={i} className="h-3 rounded-sm transition-colors duration-500"
            style={{ background: i < Math.round(rate / 5) ? (after ? C.green : C.pink) : C.line, transitionDelay: `${i * 30}ms` }} />
        ))}
      </div>
    </div>
  );
};
