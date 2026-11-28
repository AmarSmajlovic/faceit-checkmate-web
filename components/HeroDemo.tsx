"use client";

import { useEffect, useState } from "react";
import { track } from "@vercel/analytics";

/**
 * A playable replica of what the extension does on faceit.com:
 * notification lands → injected button searches → "Match Details" → match room.
 * Button states and colours mirror src/content.ts exactly.
 */

type Phase = "empty" | "searching" | "ready" | "room";

const TEAM_A = [
  { nick: "you", k: 21, d: 14, you: true },
  { nick: "kozak", k: 17, d: 15 },
  { nick: "m1lo", k: 12, d: 16 },
  { nick: "trailmix", k: 11, d: 17 },
  { nick: "vrba", k: 8, d: 18 },
];

const TEAM_B = [
  { nick: "xX_ghost_Xx", k: 38, d: 6, banned: true },
  { nick: "dunja", k: 15, d: 14 },
  { nick: "pekmez", k: 14, d: 16 },
  { nick: "r0ck", k: 10, d: 15 },
  { nick: "lazy_aim", k: 3, d: 18 },
];

export function HeroDemo() {
  const [phase, setPhase] = useState<Phase>("empty");
  const [run, setRun] = useState(0);

  useEffect(() => {
    setPhase("empty");
    const t1 = setTimeout(() => setPhase("searching"), 700);
    const t2 = setTimeout(() => setPhase("ready"), 2300);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [run]);

  return (
    <div className="w-full max-w-[26rem]">
      {/* FACEIT notifications drawer */}
      <div className="overflow-hidden rounded-md border border-line bg-ink-800 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]">
        <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
          <span className="text-[15px] font-bold">Notifications</span>
          <button
            type="button"
            onClick={() => setRun((r) => r + 1)}
            className="rounded px-2 py-1 text-xs font-semibold text-white/50 transition-colors hover:bg-ink-700 hover:text-white"
          >
            Replay
          </button>
        </div>

        <div className="min-h-[10.5rem] px-5 py-4" aria-live="polite">
          {phase === "empty" ? (
            <p className="pt-10 text-center text-sm text-white/30">No new notifications</p>
          ) : (
            <div key={run} className="animate-notif-in">
              <p className="tnum text-xs font-medium text-white/40">Today, 16:02</p>
              <div className="mt-3 flex items-start gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-black/40">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 text-faceit-orange" aria-hidden>
                    <path d="M4 15 20 6l-6 12-2-5-8 2Z" fill="currentColor" />
                  </svg>
                </span>
                <p className="text-[13px] leading-snug text-white/85">
                  <strong className="font-semibold text-white">xX_ghost_Xx</strong> has been
                  banned, thank you for your report!
                </p>
              </div>

              {phase === "searching" && (
                <div className="mt-4 flex h-8 w-full items-center justify-center gap-2 rounded bg-[rgb(100,100,100)] text-[11px] font-bold uppercase text-white">
                  <span className="cm-spinner" />
                  Searching...
                </div>
              )}
              {(phase === "ready" || phase === "room") && (
                <button
                  type="button"
                  onClick={() => {
                    setPhase("room");
                    track("demo_match_details");
                  }}
                  className="relative mt-4 flex h-8 w-full items-center justify-center rounded bg-[rgb(255,85,0)] text-[11px] font-bold uppercase text-white transition-colors hover:bg-[rgb(255,120,60)]"
                >
                  Match Details
                  {phase === "ready" && (
                    <span className="absolute -right-1.5 -top-1.5 flex h-3 w-3">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-faceit-orange opacity-60" />
                      <span className="relative inline-flex h-3 w-3 rounded-full bg-faceit-orange ring-2 ring-ink-800" />
                    </span>
                  )}
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* The match room that opens in a new tab */}
      {phase === "room" ? (
        <div className="animate-room-in mt-3 overflow-hidden rounded-md border border-line bg-ink-800">
          <div className="flex items-center justify-between bg-ink-700 px-5 py-3">
            <div>
              <p className="text-sm font-bold">Mirage</p>
              <p className="text-xs text-white/45">Played 4 days ago, 31 matches back</p>
            </div>
            <p className="tnum font-display text-3xl font-extrabold">
              <span className="text-loss">9</span>
              <span className="px-1.5 text-white/30">:</span>
              <span className="text-win">13</span>
            </p>
          </div>
          <div className="grid grid-cols-2 divide-x divide-line text-[12px]">
            {[TEAM_A, TEAM_B].map((team, i) => (
              <ul key={i} className="divide-y divide-line">
                {team.map((p) => (
                  <li
                    key={p.nick}
                    className={`tnum flex items-center justify-between px-3 py-1.5 ${
                      "banned" in p ? "bg-faceit-orange/10" : ""
                    }`}
                  >
                    <span
                      className={`truncate ${
                        "you" in p
                          ? "font-semibold text-white"
                          : "banned" in p
                            ? "font-semibold text-faceit-orange line-through decoration-2"
                            : "text-white/60"
                      }`}
                    >
                      {p.nick}
                    </span>
                    <span className="text-white/40">
                      {p.k}/{p.d}
                    </span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      ) : (
        <p className="mt-3 text-center text-xs text-white/35">
          {phase === "ready" ? "Click Match Details" : "Interactive demo of the extension"}
        </p>
      )}
    </div>
  );
}
