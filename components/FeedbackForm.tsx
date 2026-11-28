"use client";

import { useState } from "react";
import { track } from "@vercel/analytics";
import { site } from "@/lib/site";

const TYPES = ["Bug", "Idea", "Other"] as const;
type FeedbackType = (typeof TYPES)[number];
type Status = "idle" | "sending" | "ok" | "error";

export function FeedbackForm() {
  const [type, setType] = useState<FeedbackType>("Bug");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");

    const data = new FormData(form);
    data.set("type", type);
    data.set("access_key", site.web3formsKey);
    data.set("subject", `CheckMate ${type} report`);
    data.set("from_name", "FACEIT CheckMate");

    try {
      const res = await fetch(site.feedbackEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (res.ok) {
        setStatus("ok");
        track("feedback_submitted", { type });
        form.reset();
        setType("Bug");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "ok") {
    return (
      <div className="flex min-h-[19rem] flex-col items-center justify-center rounded-md border border-line bg-ink-800 p-8 text-center">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-win/15 text-win">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor">
            <path d="m5 13 4 4L19 7" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h3 className="mt-5 font-display text-3xl font-extrabold uppercase">
          Sent. Thanks.
        </h3>
        <p className="mt-2 max-w-xs text-sm text-white/55">
          If you left an email, I&apos;ll reply there.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-faceit-orange hover:underline"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-md border border-line bg-ink-800 p-6 sm:p-7"
    >
      {/* honeypot for spam bots (Web3Forms checks this field) */}
      <input type="checkbox" name="botcheck" tabIndex={-1} className="hidden" style={{ display: "none" }} />

      <div className="flex gap-1 rounded bg-ink-900 p-1" role="group" aria-label="Feedback type">
        {TYPES.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setType(t)}
            aria-pressed={type === t}
            className={`flex-1 rounded px-3 py-2 text-sm font-semibold transition-colors ${
              type === t
                ? "bg-ink-600 text-white"
                : "text-white/50 hover:text-white"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <label className="mt-5 block text-sm font-medium text-white/70">
        What&apos;s on your mind?
        <textarea
          name="message"
          required
          rows={4}
          placeholder={
            type === "Bug"
              ? "It said 'Auth Error' after clicking Match Details on..."
              : "It would be great if CheckMate could also..."
          }
          className="mt-2 w-full resize-none rounded border border-line bg-ink-900 px-3.5 py-3 text-sm text-white placeholder:text-white/25 focus:border-faceit-orange/60 focus:outline-none focus:ring-1 focus:ring-faceit-orange/40"
        />
      </label>

      <label className="mt-4 block text-sm font-medium text-white/70">
        Email <span className="font-normal text-white/35">(optional, so I can reply)</span>
        <input
          type="email"
          name="email"
          placeholder="you@email.com"
          className="mt-2 w-full rounded border border-line bg-ink-900 px-3.5 py-3 text-sm text-white placeholder:text-white/25 focus:border-faceit-orange/60 focus:outline-none focus:ring-1 focus:ring-faceit-orange/40"
        />
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 h-12 w-full rounded bg-faceit-orange text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-faceit-glow disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send feedback"}
      </button>

      {status === "error" && (
        <p className="mt-3 text-center text-sm text-loss">
          Didn&apos;t send. Check your connection and try again.
        </p>
      )}
    </form>
  );
}
