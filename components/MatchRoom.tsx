"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

/**
 * The match room CheckMate opens. Shown as a popped-out browser tab:
 * the room loads, CheckMate scans every player card, then stamps the cheater.
 */

export type Player = {
  nick: string;
  elo: number;
  lvl: number;
  k: number;
  d: number;
  hs: number;
  you?: boolean;
  banned?: boolean;
};

export const TEAM_A: Player[] = [
  { nick: "you", elo: 1874, lvl: 9, k: 21, d: 14, hs: 48, you: true },
  { nick: "kozak", elo: 1932, lvl: 9, k: 17, d: 15, hs: 52 },
  { nick: "m1lo", elo: 1701, lvl: 8, k: 12, d: 16, hs: 41 },
  { nick: "trailmix", elo: 1655, lvl: 8, k: 11, d: 17, hs: 36 },
  { nick: "vrba", elo: 1590, lvl: 7, k: 8, d: 18, hs: 29 },
];

export const TEAM_B: Player[] = [
  { nick: "xX_ghost_Xx", elo: 2410, lvl: 10, k: 38, d: 6, hs: 81, banned: true },
  { nick: "dunja", elo: 1810, lvl: 9, k: 15, d: 14, hs: 47 },
  { nick: "pekmez", elo: 1744, lvl: 8, k: 14, d: 16, hs: 44 },
  { nick: "r0ck", elo: 1688, lvl: 8, k: 10, d: 15, hs: 38 },
  { nick: "lazy_aim", elo: 1502, lvl: 7, k: 3, d: 18, hs: 22 },
];

// Order the scanner walks through the cards: left column then right, cheater last.
const SCAN_ORDER = [...TEAM_A, ...TEAM_B.slice(1), TEAM_B[0]].map((p) => p.nick);

type Stage = "loading" | "scanning" | "found";

export function MatchRoom({ onClose }: { onClose: () => void }) {
  const [stage, setStage] = useState<Stage>("loading");
  const [scanIdx, setScanIdx] = useState(-1);
  const [score, setScore] = useState({ a: 0, b: 0 });

  // Close on Escape, lock page scroll while open.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  // loading → score ticks up → scanner sweeps the cards → cheater found.
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, fn: () => void) => timers.push(setTimeout(fn, ms));

    at(650, () => setStage("scanning"));
    for (let i = 1; i <= 13; i++) {
      at(650 + i * 45, () => setScore({ a: Math.min(i, 9), b: i }));
    }
    SCAN_ORDER.forEach((_, i) => at(900 + i * 140, () => setScanIdx(i)));
    at(900 + SCAN_ORDER.length * 140 + 150, () => setStage("found"));
    return () => timers.forEach(clearTimeout);
  }, []);

  const scanning = stage === "scanning" ? SCAN_ORDER[scanIdx] : undefined;
  const found = stage === "found";

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto p-3 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Match room"
    >
      <button
        type="button"
        aria-label="Close match room"
        onClick={onClose}
        className="animate-fade-in fixed inset-0 cursor-default bg-black/75 backdrop-blur-sm"
      />

      <div className="animate-tab-pop relative w-full max-w-5xl overflow-hidden rounded-lg border border-line bg-ink-900 shadow-[0_40px_120px_-20px_rgba(255,85,0,0.25)]">
        {/* Browser chrome: this opened in a new tab */}
        <div className="flex items-center gap-3 border-b border-line bg-ink-800 px-4 py-2.5">
          <div className="flex gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded bg-ink px-3 py-1.5 text-xs text-white/45">
            <svg viewBox="0 0 24 24" className="h-3 w-3 shrink-0" fill="currentColor" aria-hidden>
              <path d="M6 10V8a6 6 0 1 1 12 0v2h1v12H5V10h1Zm2 0h8V8a4 4 0 1 0-8 0v2Z" />
            </svg>
            <span className="truncate">
              faceit.com/en/cs2/room/<span className="text-white/75">1-7c3e9a1f-ghost</span>
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid h-7 w-7 place-items-center rounded text-white/50 transition-colors hover:bg-ink-700 hover:text-white"
            aria-label="Close"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        {/* Loading bar */}
        <div className="h-0.5 bg-ink-800">
          <div className={`h-full bg-faceit-orange transition-[width] ease-out ${stage === "loading" ? "w-2/3 duration-500" : "w-full duration-200"} ${found ? "opacity-0" : ""}`} />
        </div>

        {/* Scoreboard header */}
        <div className="relative border-b border-line bg-[radial-gradient(ellipse_at_top,rgba(255,85,0,0.12),transparent_60%)] px-4 py-5 sm:px-8">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-8">
            <TeamName name="team_you" side="left" />
            <div className="tnum flex items-center gap-4 sm:gap-6">
              <span className="font-display text-4xl font-black text-loss sm:text-6xl">{score.a}</span>
              <div className="text-center text-[11px] leading-tight text-white/45">
                <p>5v5 · EU</p>
                <p className="my-0.5 text-sm font-bold text-white">Finished</p>
                <p>Best of 1</p>
              </div>
              <span className="font-display text-4xl font-black text-win sm:text-6xl">{score.b}</span>
            </div>
            <TeamName name="team_ghost" side="right" />
          </div>
        </div>

        {/* Room body */}
        <div className="grid gap-3 p-3 sm:p-4 lg:grid-cols-[1fr_15rem_1fr]">
          <Roster team={TEAM_A} stage={stage} scanning={scanning} offset={0} />

          <div className="order-first flex flex-col gap-3 lg:order-none">
            <div className="overflow-hidden rounded-md border border-line bg-ink-800">
              <p className="px-3 pt-2.5 text-xs font-semibold text-white/45">Map</p>
              <div className="relative m-3 mt-2 h-16 overflow-hidden rounded bg-[linear-gradient(135deg,#6b5a3e,#3b2f22_55%,#1f1a14)]">
                <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(#000_1px,transparent_1px),linear-gradient(90deg,#000_1px,transparent_1px)] [background-size:12px_12px]" />
                <span className="absolute bottom-2 left-3 font-display text-2xl font-black uppercase tracking-wide">
                  Mirage
                </span>
              </div>
            </div>

            <Verdict stage={stage} scanIdx={scanIdx} />

            <div className="flex flex-col gap-2">
              <button
                type="button"
                className="h-9 rounded bg-faceit-orange text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-faceit-glow"
                onClick={onClose}
              >
                Back to your notifications
              </button>
              <p className="text-center text-[11px] text-white/35">Played 4 days ago, 31 matches back</p>
            </div>
          </div>

          <Roster team={TEAM_B} stage={stage} scanning={scanning} offset={5} />
        </div>
      </div>
    </div>,
    document.body,
  );
}

function TeamName({ name, side }: { name: string; side: "left" | "right" }) {
  return (
    <div className={`flex min-w-0 items-center gap-3 ${side === "left" ? "justify-end" : "flex-row-reverse justify-end"}`}>
      <span className="hidden truncate text-sm font-bold sm:block sm:text-base">{name}</span>
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line bg-ink-700 font-display text-lg font-black uppercase text-white/70 sm:h-11 sm:w-11">
        {name.split("_")[1][0]}
      </span>
    </div>
  );
}

function Roster({
  team,
  stage,
  scanning,
  offset,
}: {
  team: Player[];
  stage: Stage;
  scanning?: string;
  offset: number;
}) {
  return (
    <ul className="flex flex-col gap-2">
      {team.map((p, i) => (
        <PlayerCard key={p.nick} p={p} stage={stage} active={scanning === p.nick} delay={(offset + i) * 40} />
      ))}
    </ul>
  );
}

function PlayerCard({ p, stage, active, delay }: { p: Player; stage: Stage; active: boolean; delay: number }) {
  const caught = p.banned && stage === "found";
  const dimmed = stage === "found" && !p.banned && !p.you;

  if (stage === "loading") {
    return (
      <li className="h-[4.25rem] animate-pulse rounded-md border border-line bg-ink-800" style={{ animationDelay: `${delay}ms` }} />
    );
  }

  return (
    <li
      className={`animate-room-in relative overflow-hidden rounded-md border bg-ink-800 transition-all duration-300 ${
        caught
          ? "border-faceit-orange shadow-[0_0_0_1px_#ff5500,0_0_40px_-6px_rgba(255,85,0,0.6)]"
          : active
            ? "border-white/40"
            : "border-line"
      } ${dimmed ? "opacity-45" : ""}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {active && <span className="animate-scan absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-faceit-orange/25 to-transparent" aria-hidden />}

      <div className="flex items-center gap-2.5 px-3 pt-2.5">
        <span
          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-bold uppercase ${
            caught ? "bg-faceit-orange text-ink" : "bg-ink-600 text-white/70"
          }`}
        >
          {p.nick.replace(/[^a-z0-9]/gi, "")[0]}
        </span>
        <div className="min-w-0 flex-1">
          <p className={`truncate text-[13px] font-bold ${caught ? "text-faceit-orange" : ""}`}>
            {p.nick}
            {p.you && <span className="ml-1.5 rounded bg-white/10 px-1 py-px text-[10px] font-semibold uppercase text-white/60">You</span>}
          </p>
        </div>
        <span className="tnum text-xs text-white/50">{p.elo}</span>
        <LevelRing lvl={p.lvl} />
      </div>

      <div className="tnum mt-2 grid grid-cols-3 border-t border-line text-[11px]">
        <Stat label="K / D" value={`${p.k} / ${p.d}`} hot={caught} />
        <Stat label="K/D ratio" value={(p.k / p.d).toFixed(2)} hot={caught} />
        <Stat label="HS %" value={`${p.hs}%`} hot={caught} />
      </div>

      {caught && (
        <span className="stamp animate-stamp absolute bottom-2 right-3 bg-ink-800/90 font-display text-2xl font-black uppercase text-faceit-orange">
          Banned
        </span>
      )}
    </li>
  );
}

function Stat({ label, value, hot }: { label: string; value: string; hot?: boolean }) {
  return (
    <div className="border-r border-line px-3 py-1.5 last:border-r-0">
      <p className={`font-semibold ${hot ? "text-faceit-orange" : "text-white/85"}`}>{value}</p>
      <p className="text-white/35">{label}</p>
    </div>
  );
}

function LevelRing({ lvl }: { lvl: number }) {
  const pct = lvl / 10;
  const color = lvl >= 10 ? "#FF5500" : lvl >= 8 ? "#FF7A33" : "#FFC800";
  return (
    <span className="relative grid h-7 w-7 shrink-0 place-items-center" aria-label={`Level ${lvl}`}>
      <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90">
        <circle cx="18" cy="18" r="15" fill="none" stroke="#303030" strokeWidth="3.5" />
        <circle
          cx="18"
          cy="18"
          r="15"
          fill="none"
          stroke={color}
          strokeWidth="3.5"
          strokeDasharray={`${pct * 94.2} 94.2`}
          strokeLinecap="round"
        />
      </svg>
      <span className="text-[10px] font-bold" style={{ color }}>
        {lvl}
      </span>
    </span>
  );
}

function Verdict({ stage, scanIdx }: { stage: Stage; scanIdx: number }) {
  const checked = Math.max(0, Math.min(scanIdx + 1, SCAN_ORDER.length));
  return (
    <div
      className={`rounded-md border p-3 transition-colors duration-300 ${
        stage === "found" ? "border-faceit-orange/60 bg-faceit-orange/10" : "border-line bg-ink-800"
      }`}
      aria-live="polite"
    >
      <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wide text-white/50">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.svg" alt="" className="h-4 w-4" />
        CheckMate
      </p>
      {stage === "found" ? (
        <div className="animate-room-in">
          <p className="mt-2 text-sm font-bold leading-snug">
            Found it. <span className="text-faceit-orange">xX_ghost_Xx</span> was in this match.
          </p>
          <p className="tnum mt-1.5 text-xs leading-relaxed text-white/55">
            38 kills, 81% headshots, banned 4 days later. This is the game you lost to them.
          </p>
        </div>
      ) : (
        <p className="tnum mt-2 flex items-center gap-2 text-xs text-white/55">
          <span className="cm-spinner" />
          {stage === "loading" ? "Opening the room..." : `Checking players ${checked}/10`}
        </p>
      )}
    </div>
  );
}
