"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Pause, Play, RotateCcw } from "lucide-react";
import { EMAIL, RESUME_URL, SCENE_STILLS } from "@/lib/portfolio-data";
import { useExperience } from "@/motion/store";
import type { PhaseScene } from "../three/phase/scene";

const CHAPTERS = [
  { n: "01", word: "See" },
  { n: "02", word: "Interpret" },
  { n: "03", word: "Act" },
];

const ANNOTATION = ["object · unresolved", "“pick up the sphere”", "grasp → lift"];

type Mode = "poster" | "live" | "static";

/** One pinned scene runs continuously beneath the three sections. */
export function Stage({ children }: { children: ReactNode }) {
  const quickView = useExperience((state) => state.quickView);
  const tailRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const sweepRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<PhaseScene | null>(null);
  const [mode, setMode] = useState<Mode>("poster");
  const [phase, setPhase] = useState(2);
  const [override, setOverride] = useState<boolean | null>(null);
  const [reduced, setReduced] = useState(false);
  const enabled = override ?? !reduced;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(query.matches);
    const saved = sessionStorage.getItem("portfolio-motion");
    if (saved) setOverride(saved === "on");
    const onChange = (event: MediaQueryListEvent) => {
      setReduced(event.matches);
      setOverride(null);
      sessionStorage.removeItem("portfolio-motion");
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas || quickView || !enabled) return;
    let cancelled = false;
    let sceneStarted = false;
    let inView = true;
    // Use the actual sticky travel so mobile browser chrome cannot change the pace.
    const progress = () => {
      const rect = wrap.getBoundingClientRect();
      const travel = Math.max(1, rect.height - canvas.clientHeight - (tailRef.current?.offsetHeight ?? 0));
      return 3 * Math.min(1, Math.max(0, -rect.top / travel));
    };
    const startScene = () => {
      if (cancelled || sceneStarted) return;
      sceneStarted = true;
      import("../three/phase/scene")
        .then(({ createPhaseScene }) => {
          if (cancelled) return;
          const scene = createPhaseScene(canvas, {
            label: labelRef.current,
            sweep: sweepRef.current,
            reduced: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
            onPhase: setPhase,
            onReady: () => setMode("live"),
            onLost: () => setMode("static"),
          });
          sceneRef.current = scene;
          scene.setProgress(progress());
          sync();
          if (process.env.NODE_ENV === "development") (window as unknown as { __phase?: PhaseScene }).__phase = scene;
        })
        .catch(() => setMode("static"));
    };
    const onScroll = () => {
      sceneRef.current?.setProgress(progress());
      startScene();
    };
    // The scene stops drawing while it is off screen or the tab is hidden.
    const sync = () => sceneRef.current?.setActive(inView && !document.hidden);
    const observer = new IntersectionObserver((entries) => {
      inView = entries[0]?.isIntersecting ?? true;
      sync();
    });
    observer.observe(wrap);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelled = true;
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, [enabled, quickView]);

  useEffect(() => {
    const enabled = override ?? !reduced;
    document.documentElement.dataset["motion"] = enabled ? "on" : "off";
    sceneRef.current?.setReduced(!enabled);
    return () => { delete document.documentElement.dataset["motion"]; };
  }, [override, reduced, mode]);
  const toggleMotion = () => {
    setOverride(!enabled);
    sessionStorage.setItem("portfolio-motion", enabled ? "off" : "on");
  };

  const live = mode === "live";
  // Replays the opening film; it only plays over the first viewport, so return there first.
  const replay = () => {
    sceneRef.current?.replay();
    if (window.scrollY > 4) window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div ref={wrapRef} className="relative" data-scene-mode={mode}>
      {/* The scene stays pinned while the hero, the summary band and the direction panel scroll over it. */}
      <div className="robot-stage sticky top-0 h-svh overflow-clip bg-background">
        {(mode !== "live" || quickView || !enabled) && <Image
          src={SCENE_STILLS.fallback.src}
          alt={SCENE_STILLS.alt}
          width={SCENE_STILLS.fallback.width}
          height={SCENE_STILLS.fallback.height}
          fetchPriority="high"
          priority
          className="absolute inset-0 size-full object-contain"
        />}
        {!quickView && enabled && <canvas
          ref={canvasRef}
          role="img" aria-label={SCENE_STILLS.alt}
          className={`absolute inset-0 size-full transition-opacity duration-1000 ${live ? "opacity-100" : "opacity-0"}`}
        />}

        {/* Scroll transitions drawn over the scene and under the text: a light sweep. */}
        <div
          ref={sweepRef}
          aria-hidden
          className="cinematic-only light-sweep pointer-events-none absolute inset-y-[-10%] left-0 w-full opacity-0 mix-blend-screen"
        />

        <div
          ref={labelRef}
          aria-hidden
          className={`cinematic-only pointer-events-none absolute left-0 top-0 opacity-0 transition-opacity duration-300 ${live ? "" : "hidden"}`}
        >
          <div className="-translate-y-full pb-1 pl-px">
            <p className="meta smoked -translate-x-3 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] text-foreground">
              <span className={phase === 2 ? "text-signal" : "text-primary"}>{["see", "interpret", "act"][phase]}</span>{" "}
              <span className="normal-case tracking-normal">{ANNOTATION[phase]}</span>
            </p>
            <span className="block h-7 w-px bg-linear-to-b from-foreground/70 to-transparent" />
          </div>
        </div>

        <div className="cinematic-only absolute inset-x-5 top-[4.5rem] z-20 sm:inset-x-10 lg:inset-x-auto lg:bottom-8 lg:right-10 lg:top-auto lg:w-[25rem]">
          <div className="motion-bar flex flex-wrap items-center gap-2">
            <ol className="meta flex min-w-0 gap-x-4 text-[11px] sm:text-xs" aria-label="Sequence">
              {CHAPTERS.map((chapter, i) => {
                const on = live && enabled && phase === i;
                return (
                  <li key={chapter.n} className={`transition-colors duration-500 ${on ? "text-foreground" : "text-foreground/45"}`}>
                    <span className={`mr-1 ${on ? (i === 2 ? "text-signal" : "text-primary") : ""}`}>{chapter.n}</span>
                    {chapter.word}
                  </li>
                );
              })}
            </ol>
            {mode === "static" && (
              <span className="meta text-[11px] text-foreground/70">Static view</span>
            )}
              <button
                type="button"
                onClick={toggleMotion}
                aria-pressed={enabled}
                className="smoked inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 text-[13px] transition-colors hover:border-foreground/60 disabled:cursor-not-allowed disabled:text-muted-foreground"
              >
                {!enabled ? (
                  <>
                    <Play className="size-3" aria-hidden /> Motion off
                  </>
                ) : (
                  <>
                    <Pause className="size-3" aria-hidden /> Motion on
                  </>
                )}
              </button>
            {live && enabled && (
              <button
                type="button"
                onClick={replay}
                className="smoked col-start-2 inline-flex shrink-0 items-center gap-2 justify-self-end rounded-full px-3.5 py-1.5 text-[13px] transition-colors hover:border-foreground/60"
              >
                <RotateCcw className="size-3" aria-hidden /> Play intro
                <span className="sr-only"> opening film</span>
              </button>
            )}
          </div>
          <p className="mt-2.5 rounded-lg bg-background/65 px-2.5 py-2 text-xs leading-snug text-foreground/75 backdrop-blur-sm lg:mt-3 lg:px-3 lg:py-2.5 lg:text-[13px]">
            <span className="text-foreground">Unitree G1 — conceptual 3D visualization.</span>{" "}
            <span className="sm:hidden">Not footage, an exact product model or employer hardware.</span>
            <span className="max-sm:hidden">
              Drawn in code for this page from the robot’s general form. Not footage, not an exact product model, not
              employer hardware or recorded work, and not affiliated with Unitree.
            </span>
          </p>
        </div>
      </div>

      <div className="pointer-events-none relative z-10 -mt-[100svh] overflow-x-clip">
        <section id="top" aria-labelledby="hero-title" className="flex min-h-[92svh] flex-col justify-end px-5 pb-8 pt-44 sm:min-h-svh sm:px-10 lg:pb-10">
          <div className="ink-pool pointer-events-auto w-fit">
            <p className="meta text-foreground/85">
              Robotics Software Engineer <span className="text-primary">·</span> VLA
            </p>
            <h1
              id="hero-title"
              className="display mt-3 text-[23.5vw] leading-[0.8] sm:text-[17vw] lg:mt-4 lg:text-[clamp(7rem,13.2vw,13.5rem)]"
            >
              Samarth
              <em className="block lg:pl-[0.55em]">Patel</em>
            </h1>
            <p className="mt-6 max-w-[31rem] text-xl leading-snug text-foreground sm:text-2xl lg:mt-8">
              I build the software that turns what a robot sees and is told into what it does.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-lg">
              <a
                href="#work"
                style={{ color: "#07080a" }}
                className="inline-flex items-center gap-2.5 rounded-full bg-foreground py-3 pl-6 pr-5 font-medium text-background transition-colors hover:bg-primary"
              >
                Selected work <ArrowDown className="size-4" aria-hidden />
              </a>
              <a href={RESUME_URL} target="_blank" rel="noreferrer" className="ulink inline-flex items-center gap-1 font-medium">
                Résumé <ArrowUpRight className="size-4" aria-hidden />
              </a>
              <a href={`mailto:${EMAIL}`} className="ulink font-medium">
                Contact
              </a>
            </div>
          </div>
        </section>

        <div className="about-band relative">
          {children}
        </div>

        <section
          id="direction"
          aria-labelledby="direction-title"
          className="relative scroll-mt-16 px-5 sm:px-10"
        >
          <div className="direction-copy pointer-events-auto max-w-xl">
            <p className="meta text-primary">03 — Direction</p>
            <h2 id="direction-title" className="display mt-3 text-[clamp(3rem,6vw,5.25rem)] leading-[0.95]">
              See, interpret, <em>act.</em>
            </h2>
            <p className="mt-3 text-[17px] leading-relaxed text-foreground sm:mt-4 sm:text-xl">
              My current direction is humanoid vision-language-action: one system that connects what a robot sees, the
              instruction it is given and the motion of its hands.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-foreground/75">
              Conceptual visualization — nothing from my current role is public.
            </p>
          </div>
        </section>
        <div ref={tailRef} aria-hidden className="scene-tail" />
      </div>
    </div>
  );
}
