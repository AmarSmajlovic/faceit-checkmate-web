"use client";

import { useCallback, useEffect, useState } from "react";
import { track } from "@vercel/analytics";
import { MatchRoom } from "@/components/MatchRoom";

/**
 * A playable replica of what the extension does on faceit.com:
 * notification lands → injected button searches → "Match Details" → match room.
 * Button states and colours mirror src/content.ts exactly.
 */

type Phase = "empty" | "searching" | "ready" | "room";

export function HeroDemo() {
  const [phase, setPhase] = useState<Phase>("empty");
  const [run, setRun] = useState(0);
  const closeRoom = useCallback(() => setPhase("ready"), []);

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
      {phase === "room" && <MatchRoom onClose={closeRoom} />}
      <p className="mt-3 text-center text-xs text-white/35">
        {phase === "ready" || phase === "room" ? "Click Match Details" : "Interactive demo of the extension"}
      </p>
    </div>
  );
}
