import Link from "next/link";
import { site } from "@/lib/site";
import { HeroDemo } from "@/components/HeroDemo";
import { FeedbackForm } from "@/components/FeedbackForm";
import { ChromeIcon, CtaButton, Wordmark, BrandLogo } from "@/components/ui";

const FAQS = [
  {
    q: "Does CheckMate get my ELO back for me?",
    a: "No, and nothing can do that automatically. CheckMate's one job is to find the exact match you shared with a banned player. Reporting it and any ELO review is handled by FACEIT. CheckMate makes sure you can open the right game in seconds instead of scrolling for an hour.",
  },
  {
    q: "Is it actually free?",
    a: "Yes. No trial, no paywall, no account. It started as a fix for my own problem and it stays free.",
  },
  {
    q: "Can using it get my FACEIT account banned?",
    a: "No. CheckMate never clicks, posts or reports anything on FACEIT, and never touches other accounts. It reads the same match pages you'd see clicking through your own history.",
  },
  {
    q: "What data does it access?",
    a: "Your own match history and the banned player's public match history, read locally in your browser to find the overlap. Nothing is stored or sent to a server I control.",
  },
  {
    q: "Which browsers are supported?",
    a: "Chrome, and Edge through the Chrome Web Store. Firefox is on the list.",
  },
  {
    q: "Which games does it work with?",
    a: "CS2 on FACEIT.",
  },
];

export default function Page() {
  return (
    <main className="min-h-screen">
      <Nav />
      <Hero />
      <Timeline />
      <Access />
      <Note />
      <Faq />
      <Feedback />
      <Footer />
    </main>
  );
}

function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-content px-5 sm:px-8 ${className}`}>{children}</div>;
}

function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" aria-label="CheckMate home">
          <Wordmark />
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-semibold text-white/60 md:flex">
          <a href="#how" className="hover:text-white">How it works</a>
          <a href="#access" className="hover:text-white">What it reads</a>
          <a href="#faq" className="hover:text-white">FAQ</a>
        </nav>
        <CtaButton size="sm" placement="nav">
          <ChromeIcon className="h-4 w-4" />
          <span className="hidden sm:inline">Add to Chrome</span>
          <span className="sm:hidden">Install</span>
        </CtaButton>
      </Container>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      {/* Map-callout grid, like a radar overlay. Purely decorative. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:linear-gradient(#232323_1px,transparent_1px),linear-gradient(90deg,#232323_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />
      <Container className="relative grid items-center gap-14 pb-20 pt-14 lg:grid-cols-[1.15fr_0.85fr] lg:pb-28 lg:pt-20">
        <div>
          <h1 className="font-display text-[3.5rem] font-black uppercase leading-[0.88] sm:text-[5.25rem] lg:text-[6.25rem]">
            They got
            <br />
            <span className="stamp animate-stamp my-[0.2em] ml-[0.04em] text-faceit-orange">Banned</span>
            <br />
            Find the match
          </h1>

          <p className="mt-9 max-w-[30rem] text-lg leading-relaxed text-white/65">
            FACEIT tells you a player you reported was banned, but not which game it was.
            CheckMate puts a <strong className="font-semibold text-white">Match Details</strong>{" "}
            button on that notification and takes you straight to the match room.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <CtaButton size="lg" placement="hero">
              <ChromeIcon className="h-5 w-5" />
              Add to Chrome, it&apos;s free
            </CtaButton>
            <p className="text-sm text-white/45">
              Used by <span className="font-semibold text-white">{site.stats.users}</span> FACEIT
              players
            </p>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <HeroDemo />
        </div>
      </Container>
    </section>
  );
}

function Timeline() {
  return (
    <section id="how" className="py-24 sm:py-32">
      <Container>
        <h2 className="max-w-2xl font-display text-5xl font-extrabold uppercase leading-[0.92] sm:text-6xl">
          How a ban usually plays out
        </h2>

        <ol className="mt-16 grid gap-px overflow-hidden rounded-md border border-line bg-line md:grid-cols-3">
          <Step when="Match day" title="You report the spinbot">
            You lose the game, report the player with 38 kills, and queue again. Nothing happens
            for days.
          </Step>
          <Step when="4 days later" title="The ban lands, the match doesn't">
            FACEIT confirms the ban with a notification. It doesn&apos;t link the match, and
            there are 30 more games on top of it now.
            <MiniHistory />
          </Step>
          <Step when="With CheckMate" title="One click, you're in the room" highlight>
            While the notification loads, CheckMate compares your recent matches with theirs. The
            shared game opens in a new tab, ready for you to review.
            <span className="mt-6 flex h-8 w-full max-w-[14rem] items-center justify-center rounded bg-faceit-orange text-[11px] font-bold uppercase">
              Match Details
            </span>
          </Step>
        </ol>
      </Container>
    </section>
  );
}

function Step({
  when,
  title,
  highlight = false,
  children,
}: {
  when: string;
  title: string;
  highlight?: boolean;
  children: React.ReactNode;
}) {
  return (
    <li className={`flex flex-col p-7 sm:p-8 ${highlight ? "bg-ink-700" : "bg-ink-900"}`}>
      <p className={`text-sm font-semibold ${highlight ? "text-faceit-orange" : "text-white/45"}`}>
        {when}
      </p>
      <h3 className="mt-3 font-display text-3xl font-extrabold uppercase leading-none">{title}</h3>
      <div className="mt-4 text-[15px] leading-relaxed text-white/60">{children}</div>
    </li>
  );
}

/** A stack of recent results with the one that matters buried in it. */
function MiniHistory() {
  const rows = [
    ["Ancient", "W", "13:8"],
    ["Inferno", "L", "11:13"],
    ["Nuke", "W", "13:5"],
    ["Anubis", "W", "13:10"],
    ["…", "", ""],
    ["Mirage", "L", "9:13"],
  ];
  return (
    <span className="mt-6 block overflow-hidden rounded border border-line text-[12px]" aria-hidden>
      {rows.map(([map, res, score], i) => (
        <span
          key={i}
          className={`tnum flex items-center justify-between border-b border-line px-3 py-1.5 last:border-b-0 ${
            i === rows.length - 1 ? "text-white/25" : "text-white/55"
          }`}
        >
          <span>{map}</span>
          <span className={res === "W" ? "text-win" : res === "L" ? "text-loss" : ""}>
            {res} {score}
          </span>
        </span>
      ))}
    </span>
  );
}

function Access() {
  return (
    <section id="access" className="border-y border-line bg-ink-900 py-24 sm:py-32">
      <Container className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <h2 className="font-display text-5xl font-extrabold uppercase leading-[0.92] sm:text-6xl">
            What it can see, and what it can&apos;t
          </h2>
          <p className="mt-6 max-w-md text-white/60">
            An extension that runs on your FACEIT account should be boring about permissions. This
            one is. Full details in the{" "}
            <Link href={site.privacyUrl} className="text-white underline decoration-faceit-orange underline-offset-4 hover:text-faceit-orange">
              privacy policy
            </Link>
            .
          </p>
        </div>

        <div className="grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2">
          <AccessList
            title="Reads, locally"
            mark="✓"
            items={[
              "Your FACEIT login, to request match data as you",
              "Your recent match history",
              "The banned player's public match history",
            ]}
          />
          <AccessList
            title="Never"
            mark="✕"
            muted
            items={[
              "Clicks, posts or reports anything for you",
              "Sends your data to a CheckMate server",
              "Asks you to create an account",
            ]}
          />
        </div>
      </Container>
    </section>
  );
}

function AccessList({
  title,
  items,
  mark,
  muted = false,
}: {
  title: string;
  items: string[];
  mark: string;
  muted?: boolean;
}) {
  return (
    <div className="bg-ink-800 p-7">
      <h3 className="font-display text-2xl font-extrabold uppercase">{title}</h3>
      <ul className="mt-5 space-y-3.5 text-[15px] text-white/70">
        {items.map((t) => (
          <li key={t} className="flex gap-3">
            <span aria-hidden className={`font-bold ${muted ? "text-white/35" : "text-win"}`}>
              {mark}
            </span>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Note() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <figure className="max-w-3xl">
          <blockquote className="font-display text-4xl font-bold leading-[1.05] sm:text-5xl">
            &ldquo;I kept getting the banned notification days after the match and could never find
            which game it was. So I made the button I wanted.&rdquo;
          </blockquote>
          <figcaption className="mt-8 flex items-center gap-3">
            <BrandLogo size={36} />
            <span className="text-sm text-white/55">
              <span className="font-semibold text-white">{site.author}</span>, made CheckMate
            </span>
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="border-t border-line py-24 sm:py-32">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <h2 className="font-display text-5xl font-extrabold uppercase leading-[0.92] sm:text-6xl">
          Questions
        </h2>
        <div className="border-t border-line">
          {FAQS.map((f) => (
            <details key={f.q} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold text-white/85 hover:text-white">
                {f.q}
                <span className="faq-plus shrink-0 text-faceit-orange transition-transform duration-200">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" aria-hidden>
                    <path d="M12 5v14M5 12h14" strokeWidth="2.2" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <p className="max-w-xl pb-6 leading-relaxed text-white/60">{f.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Feedback() {
  return (
    <section id="feedback" className="border-t border-line bg-ink-900 py-24 sm:py-32">
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <h2 className="font-display text-5xl font-extrabold uppercase leading-[0.92] sm:text-6xl">
            Something broke?
          </h2>
          <p className="mt-6 max-w-md text-white/60">
            CheckMate is made by one person. If the button says Auth Error, finds the wrong match,
            or you want it to do more, tell me here. It decides what gets fixed next.
          </p>
        </div>
        <FeedbackForm />
      </Container>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line">
      <Container className="py-20">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-xl font-display text-5xl font-black uppercase leading-[0.9] sm:text-6xl">
            Next ban, you&apos;ll know which match.
          </p>
          <CtaButton size="lg" placement="footer" className="self-start md:self-auto">
            <ChromeIcon className="h-5 w-5" />
            Add to Chrome
          </CtaButton>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-line pt-8 text-sm text-white/45 md:flex-row md:items-center md:justify-between">
          <Wordmark className="text-white" />
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href={site.chromeUrl} target="_blank" rel="noopener" className="hover:text-white">
              Chrome Web Store
            </Link>
            <a href="#feedback" className="hover:text-white">Report a bug</a>
            {site.discordUrl !== "#" && (
              <Link href={site.discordUrl} className="hover:text-white">Discord</Link>
            )}
            <Link href={site.privacyUrl} className="hover:text-white">Privacy</Link>
          </nav>
        </div>
        <a
          href="https://www.smokepractice.com/?utm_source=checkmate&utm_medium=landing"
          target="_blank"
          rel="noopener"
          className="group mt-8 inline-flex items-center gap-3 text-sm text-white/50"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/smokepractice.png" alt="" width={28} height={28} />
          <span>
            Also by {site.author}:{" "}
            <span className="font-semibold text-white group-hover:text-faceit-orange">SmokePractice</span>
            , practice CS2 smokes in 3D in your browser.
          </span>
        </a>
        <p className="mt-6 text-xs text-white/30">
          © {year} CheckMate. Independent project, not affiliated with FACEIT or Valve.
        </p>
      </Container>
    </footer>
  );
}
