"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  ArrowRight,
  Sparkles,
  Boxes,
  GitBranch,
  Waypoints,
  Gauge,
  Palette,
  Map,
  Code2,
  Zap,
  Trophy,
  Terminal,
  Swords,
} from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import ProgressRing from "@/components/ui/ProgressRing";
import { STRUCTURE_ITEMS, PATTERN_ITEMS } from "@/lib/nav";
import { leetcodeIndex } from "@/lib/leetcode-index";
import { useProgressStore } from "@/lib/store/progress";
import { gsap } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";
import { useScrollReveal } from "@/lib/hooks/useScrollReveal";

const FEATURES = [
  {
    icon: Gauge,
    title: "Real Step-Through Engine",
    body: "Play, pause, step, scrub, and change speed on every algorithm — not a canned GIF.",
    tone: "text-cyan",
    glow: "from-cyan/30",
  },
  {
    icon: Palette,
    title: "Color With Meaning",
    body: "Cyan = active pointer. Violet = visited. Amber = found. Consistent everywhere.",
    tone: "text-violet",
    glow: "from-violet/30",
  },
  {
    icon: Map,
    title: "Mission Map",
    body: "A skill-tree sidebar that tracks your real progress through every topic.",
    tone: "text-amber",
    glow: "from-amber/30",
  },
  {
    icon: Terminal,
    title: "Code Playground",
    body: "Edit and run JavaScript or Python right in the browser, no setup.",
    tone: "text-cyan",
    glow: "from-cyan/30",
    href: "/playground",
  },
  {
    icon: Swords,
    title: "Boss Battles",
    body: "Timed quiz fights with lives and XP. Beat the boss to earn rewards.",
    tone: "text-pink",
    glow: "from-pink/30",
    href: "/challenge",
  },
  {
    icon: Trophy,
    title: "XP, Badges & Streaks",
    body: "Level up as you learn and climb the leaderboard.",
    tone: "text-violet",
    glow: "from-violet/30",
    href: "/leaderboard",
  },
];

const STATS = [
  { value: `${STRUCTURE_ITEMS.length + PATTERN_ITEMS.length}`, label: "Topics", tone: "text-cyan", delay: 0 },
  { value: `${leetcodeIndex.length}+`, label: "Solutions", tone: "text-violet", delay: 0.4 },
  { value: "4", label: "Languages", tone: "text-amber", delay: 0.8 },
  { value: "∞", label: "Replays", tone: "text-pink", delay: 1.2 },
];

function SectionTitle({ index, title, icon }: { index: string; title: string; icon?: React.ReactNode }) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <span className="font-mono-data text-xs text-text-muted">{index}</span>
      <span className="h-px w-8 bg-gradient-to-r from-cyan to-violet" aria-hidden />
      {icon}
      <h2 className="gradient-text font-mono-data text-xl sm:text-2xl font-extrabold uppercase tracking-wider">{title}</h2>
    </div>
  );
}

export default function Home() {
  const modules = useProgressStore((s) => s.modules);
  const reducedMotion = usePrefersReducedMotion();

  const heroRef = useRef<HTMLDivElement>(null);
  const structureGridRef = useRef<HTMLDivElement>(null);
  const patternGridRef = useRef<HTMLDivElement>(null);

  // Hero load sequence: a real GSAP timeline rather than uniform
  // fade-ups — the badge and headline overlap slightly as they enter,
  // the subheadline/CTA follow with their own easing, and the stat
  // cards land last with a short stagger so the whole thing reads as
  // one choreographed beat instead of four identical tweens.
  useEffect(() => {
    const root = heroRef.current;
    if (!root) return;

    if (reducedMotion) {
      gsap.set(root.querySelectorAll("[data-hero-item], [data-hero-card]"), {
        opacity: 1,
        y: 0,
        scale: 1,
      });
      return;
    }

    const badge = root.querySelector("[data-hero-badge]");
    const headline = root.querySelector("[data-hero-headline]");
    const sub = root.querySelector("[data-hero-sub]");
    const cta = root.querySelector("[data-hero-cta]");
    const cards = root.querySelectorAll("[data-hero-card]");

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.set([badge, headline, sub, cta, cards], { opacity: 0 })
        .fromTo(badge, { y: -8, scale: 0.9 }, { y: 0, scale: 1, opacity: 1, duration: 0.45 })
        .fromTo(
          headline,
          { y: 26 },
          { y: 0, opacity: 1, duration: 0.7, ease: "expo.out" },
          "-=0.25"
        )
        .fromTo(sub, { y: 18 }, { y: 0, opacity: 1, duration: 0.55 }, "-=0.4")
        .fromTo(cta, { y: 14 }, { y: 0, opacity: 1, duration: 0.5 }, "-=0.3")
        .fromTo(
          cards,
          { y: 22, scale: 0.97 },
          { y: 0, scale: 1, opacity: 1, duration: 0.5, stagger: 0.1 },
          "-=0.2"
        );
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  useScrollReveal(structureGridRef, "[data-reveal-card]");
  useScrollReveal(patternGridRef, "[data-reveal-card]");

  return (
    <div className="flex flex-col" ref={heroRef}>
      {/* Hero */}
      <section className="relative flex flex-col items-center text-center px-6 pt-20 pb-16 sm:pt-28 sm:pb-20 overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-full [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_75%)]">
          <div className="hud-grid absolute inset-0 opacity-70" />
        </div>

        <div data-hero-badge className="relative flex items-center gap-2 mb-7">
          <span className="neon-ring rounded-full">
            <span className="glass flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-mono-data uppercase tracking-widest">
              <span className="pulse-dot h-2 w-2 rounded-full bg-lime" aria-hidden />
              <Sparkles size={12} className="text-amber" aria-hidden />
              {STRUCTURE_ITEMS.length + PATTERN_ITEMS.length} topics · {leetcodeIndex.length}+ problems solved
            </span>
          </span>
        </div>

        <h1
          data-hero-headline
          className="relative font-mono-data text-6xl sm:text-8xl lg:text-9xl font-extrabold tracking-tighter leading-none"
        >
          <span className="block gradient-text">ALGO</span>
          <span className="block text-foreground [text-shadow:0_0_40px_rgba(0,240,255,0.35)]">
            VERSE<span className="blink text-cyan" aria-hidden>_</span>
          </span>
        </h1>

        <p
          data-hero-sub
          className="relative mt-7 max-w-2xl text-text-muted text-base sm:text-xl leading-relaxed"
        >
          Learn data structures &amp; algorithms the way they actually work. A real
          step-through visualizer, theory that doesn&apos;t waste your time, and a HUD
          that tracks <span className="text-foreground font-semibold">what you&apos;ve actually mastered</span>.
        </p>

        <div
          data-hero-cta
          className="relative mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link href="/dsa/arrays">
            <Button variant="primary" className="!px-8 !py-4 text-base">
              <Zap size={16} className="mr-2" aria-hidden /> Start Learning <ArrowRight size={16} className="ml-2" />
            </Button>
          </Link>
          <Link href="/patterns/two-pointers">
            <Button variant="secondary" className="!px-8 !py-4 text-base">
              Explore Patterns
            </Button>
          </Link>
        </div>

        {/* stat strip */}
        <div className="relative mt-14 grid w-full max-w-4xl grid-cols-2 sm:grid-cols-4 gap-3">
          {STATS.map((st) => (
            <div
              key={st.label}
              data-hero-card
              className="glass spotlight rounded-2xl px-4 py-5 text-center float-y"
              style={{ animationDelay: `${st.delay}s` }}
            >
              <p className={`font-mono-data text-3xl sm:text-4xl font-extrabold ${st.tone}`}>{st.value}</p>
              <p className="mt-1 text-[11px] font-mono-data uppercase tracking-widest text-text-muted">{st.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Ticker of every pattern */}
      <section aria-label="Pattern library ticker" className="pb-16">
        <div className="marquee">
          <div className="marquee-track" aria-hidden>
            {[...PATTERN_ITEMS, ...PATTERN_ITEMS].map((item, i) => (
              <Link
                key={`${item.slug}-${i}`}
                href={item.href}
                tabIndex={i >= PATTERN_ITEMS.length ? -1 : 0}
                className="glass flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs font-mono-data uppercase tracking-wider hover:border-cyan/60 hover:text-cyan"
              >
                <Waypoints size={12} className="text-violet" aria-hidden /> {item.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="glow-rule mx-auto mb-16 w-full max-w-5xl" />

      {/* Feature grid */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-5xl">
          <SectionTitle index="01" title="Built different" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map((f) => {
              const card = (
                <GlassCard tilt data-hero-card className="relative h-full flex flex-col gap-3 overflow-hidden">
                  <div aria-hidden className={`absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-to-br ${f.glow} to-transparent blur-2xl`} />
                  <span className={`glass relative flex h-11 w-11 items-center justify-center rounded-xl ${f.tone}`}>
                    <f.icon size={20} aria-hidden />
                  </span>
                  <p className="relative font-semibold">{f.title}</p>
                  <p className="relative text-sm text-text-muted leading-relaxed">{f.body}</p>
                </GlassCard>
              );
              return f.href ? (
                <Link key={f.title} href={f.href} className="block">
                  {card}
                </Link>
              ) : (
                <div key={f.title}>{card}</div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Data structures */}
      <section className="px-6 pb-16">
        <div className="mx-auto max-w-5xl">
          <SectionTitle index="02" title="Data Structures" icon={<Boxes size={18} className="text-cyan" aria-hidden />} />
          <div ref={structureGridRef} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {STRUCTURE_ITEMS.map((item) => (
              <div key={item.slug} data-reveal-card>
                <ModuleCard
                  href={item.href}
                  title={item.title}
                  description={item.description}
                  percent={modules[item.slug]?.percent ?? 0}
                  icon={GitBranch}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Patterns */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-5xl">
          <SectionTitle index="03" title="Pattern Library" icon={<Waypoints size={18} className="text-violet" aria-hidden />} />
          <div ref={patternGridRef} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {PATTERN_ITEMS.map((item) => (
              <div key={item.slug} data-reveal-card>
                <ModuleCard
                  href={item.href}
                  title={item.title}
                  description={item.description}
                  percent={modules[item.slug]?.percent ?? 0}
                  icon={Waypoints}
                  color="violet"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LeetCode callout */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-5xl">
          <Link href="/leetcode">
            <GlassCard
              tilt
              glow="cyan"
              className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 hover:border-cyan/40 transition-colors"
            >
              <div className="flex items-start gap-4">
                <span className="glass flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-cyan">
                  <Code2 size={20} />
                </span>
                <div>
                  <p className="font-mono-data text-sm uppercase tracking-wider text-cyan">
                    LeetCode Vault
                  </p>
                  <p className="font-semibold text-base mt-1">
                    {leetcodeIndex.length} problems solved and explained
                  </p>
                  <p className="text-xs text-text-muted mt-1 max-w-md leading-relaxed">
                    Full approach write-ups plus Python, Java &amp; C++ solutions for every
                    problem — searchable by number or title.
                  </p>
                </div>
              </div>
              <Button variant="secondary" className="shrink-0">
                Browse Problems <ArrowRight size={15} className="ml-1.5" />
              </Button>
            </GlassCard>
          </Link>
        </div>
      </section>
    </div>
  );
}

function ModuleCard({
  href,
  title,
  description,
  percent,
  icon: Icon,
  color = "cyan",
}: {
  href: string;
  title: string;
  description: string;
  percent: number;
  icon: React.ElementType;
  color?: "cyan" | "violet";
}) {
  return (
    <Link href={href}>
      <GlassCard tilt className="relative h-full flex flex-col gap-3 hover:border-cyan/40 transition-colors overflow-hidden">
        <div aria-hidden className={`absolute -right-8 -top-8 h-24 w-24 rounded-full blur-2xl opacity-60 ${color === "cyan" ? "bg-cyan/25" : "bg-violet/25"}`} />
        <div className="flex items-start justify-between">
          <Icon size={18} className={color === "cyan" ? "text-cyan" : "text-violet"} />
          <ProgressRing percent={percent} size={36} strokeWidth={3.5} color={color} />
        </div>
        <div>
          <p className="font-semibold text-sm">{title}</p>
          <p className="text-xs text-text-muted mt-1 leading-relaxed">{description}</p>
        </div>
      </GlassCard>
    </Link>
  );
}
