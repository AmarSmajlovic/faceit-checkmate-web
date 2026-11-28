"use client";

import Link from "next/link";
import { track } from "@vercel/analytics";
import { site } from "@/lib/site";

/** Crosshair + check: "check the match" in the language of CS. */
export function BrandLogo({ size = 28, className = "" }: { size?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo.svg"
      alt=""
      width={size}
      height={size}
      className={`shrink-0 ${className}`}
    />
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <BrandLogo size={30} />
      <span className="font-display text-2xl font-extrabold uppercase leading-none tracking-wide">
        CheckMate
      </span>
    </span>
  );
}

export function ChromeIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M12 2a10 10 0 0 1 8.66 5H12a5 5 0 0 0-4.9 6.06L3.34 6.6A10 10 0 0 1 12 2Zm-8.9 6.6 4.36 7.56A5 5 0 0 0 12 17a5 5 0 0 0 .9-.08l-3.6 6.02A10 10 0 0 1 3.1 8.6ZM12 22a10 10 0 0 1-.13 0l4.35-7.56A5 5 0 0 0 17 12a5 5 0 0 0-.8-2.72l6.63.02A10 10 0 0 1 12 22Zm0-6a4 4 0 1 1 0-8 4 4 0 0 1 0 8Z" />
    </svg>
  );
}

/**
 * Install button. Same shape as FACEIT's own primary buttons (4px radius,
 * uppercase, orange) so it feels native next to the product it extends.
 */
export function CtaButton({
  children,
  size = "md",
  placement,
  className = "",
}: {
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
  placement: string;
  className?: string;
}) {
  const sizes = {
    sm: "h-9 px-4 text-[13px]",
    md: "h-11 px-6 text-sm",
    lg: "h-14 px-8 text-base",
  };
  return (
    <Link
      href={site.chromeUrl}
      target="_blank"
      rel="noopener"
      onClick={() => track("add_to_chrome", { placement })}
      className={`inline-flex items-center justify-center gap-2.5 rounded bg-faceit-orange font-bold uppercase tracking-wide text-white transition-colors hover:bg-faceit-glow active:bg-faceit-dim ${sizes[size]} ${className}`}
    >
      {children}
    </Link>
  );
}
