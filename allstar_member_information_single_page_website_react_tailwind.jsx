// Allstar Member Information — Single‑Page Website
// Color scheme: red (#dc2626), black (#0b0b0c), silver/gray, and white
// Notes: Replace the logo placeholder with your actual logo image. The top buttons link to each section.

import React from "react";

export default function AllstarMemberInformationSite() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black text-white scroll-smooth">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-zinc-300 via-zinc-100 to-zinc-300 text-black">
        <div className="mx-auto max-w-7xl px-4 py-2 flex items-center justify-between">
          {/* Logo placeholder */}
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl border-2 border-dashed border-zinc-500 bg-white/70 flex items-center justify-center text-[10px] leading-tight text-zinc-600">
              Your
              <br />
              Logo
              <br />
              Here
            </div>
            <div className="">
              <h1 className="text-xl font-extrabold tracking-wide text-zinc-900">
                Allstar Member Information
              </h1>
              <p className="text-xs text-zinc-600">
                Welcome! Everything members need — all in one place.
              </p>
            </div>
          </div>

          {/* Quick actions (edit as needed) */}
          <div className="hidden sm:flex items-center gap-2">
            <a
              href="#news"
              className="rounded-xl px-4 py-2 text-sm font-semibold bg-red-600 text-white shadow hover:opacity-90 active:opacity-80 focus:outline-none focus:ring-2 focus:ring-red-400"
              aria-label="Jump to News"
            >
              News
            </a>
            <a
              href="#competition"
              className="rounded-xl px-4 py-2 text-sm font-semibold bg-zinc-900 text-white shadow hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-400"
              aria-label="Jump to Competition Information"
            >
              Competition Info
            </a>
            <a
              href="#calendar"
              className="rounded-xl px-4 py-2 text-sm font-semibold bg-white text-zinc-900 shadow hover:bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-400"
              aria-label="Jump to Calendars & Schedules"
            >
              Calendars & Schedules
            </a>
          </div>
        </div>
      </div>

      {/* Hero / Masthead */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" aria-hidden>
          <div className="h-full w-full bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_35%),radial-gradient(circle_at_70%_60%,rgba(220,38,38,0.35),transparent_45%)]" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-14 md:py-20">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <h2 className="text-3xl md:text-5xl font-extrabold leading-tight">
                Red • Black • Silver • Gray • White
              </h2>
              <p className="mt-4 text-base md:text-lg text-zinc-300">
                Keep members in the loop with announcements, competition details,
                and up‑to‑date calendars. Customize this page with your logo and
                content — the buttons above jump directly to each section.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#news" className="inline-flex items-center rounded-2xl bg-red-600 px-5 py-3 font-semibold shadow hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-red-400">
                  View Latest News
                </a>
                <a href="#competition" className="inline-flex items-center rounded-2xl bg-zinc-800 px-5 py-3 font-semibold shadow hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-zinc-400">
                  Competition Info
                </a>
                <a href="#calendar" className="inline-flex items-center rounded-2xl bg-white text-zinc-900 px-5 py-3 font-semibold shadow hover:bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-300">
                  Calendars & Schedules
                </a>
              </div>
            </div>
            <div className="mx-auto w-full max-w-md">
              <div className="rounded-3xl border border-zinc-700 bg-gradient-to-br from-zinc-900 to-zinc-800 p-5 shadow-2xl">
                <div className="rounded-2xl bg-gradient-to-r from-zinc-200 to-zinc-400 p-[1px]">
                  <div className="rounded-2xl bg-zinc-950/90 p-6">
                    <p className="text-sm text-zinc-300">
                      <span className="font-semibold text-white">Logo spot:</span>
                      <br /> Replace the square at the top left or place
                      your image here.
                    </p>
                    <div className="mt-4 flex items-center justify-center">
                      <div className="h-28 w-28 rounded-2xl border-2 border-dashed border-zinc-600 bg-zinc-800/60" />
                    </div>
                    <div className="mt-5 grid grid-cols-3 gap-2 text-center text-[11px]">
                      <div className="rounded-xl bg-red-600/90 px-2 py-2 font-semibold">Red</div>
                      <div className="rounded-xl bg-zinc-900 px-2 py-2 font-semibold text-white">Black</div>
                      <div className="rounded-xl bg-white px-2 py-2 font-semibold text-zinc-900">White</div>
                      <div className="col-span-3 rounded-xl bg-gradient-to-r from-zinc-300 to-zinc-500 px-2 py-2 font-semibold text-zinc-900">
                        Silver / Gray
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Sections */}
      <main className="mx-auto max-w-7xl px-4 pb-20">
        {/* News */}
        <section id="news" className="scroll-mt-24 pt-12">
          <SectionHeader title="News" subtitle="Announcements, updates, and important notices for members." />
          <CardGrid>
            <InfoCard
              tag="Update"
              title="Welcome to the Allstar season!"
              text="Post your latest announcements here — try team placements, practice changes, parent meetings, and more."
              ctaText="Post a News Item"
            />
            <InfoCard
              tag="Reminder"
              title="Uniform fitting week"
              text="Add dates, times, and location details. Include what athletes should bring."
              ctaText="Add Details"
            />
            <InfoCard
              tag="Alert"
              title="Weather policy"
              text="Summarize your severe weather and closure policy. Link out to full policy if needed."
              ctaText="Edit Policy"
            />
          </CardGrid>
        </section>

        {/* Competition Information */}
        <section id="competition" className="scroll-mt-24 pt-12">
          <SectionHeader
            title="Competition Information"
            subtitle="Event schedules, venues, travel notes, and athlete check‑in times."
          />
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-6 shadow-lg">
              <h3 className="text-lg font-bold">Upcoming Events</h3>
              <ul className="mt-4 space-y-3 text-sm text-zinc-300">
                <li>
                  <span className="font-semibold text-white">Showcase:</span> Add date, call time, and uniform.
                </li>
                <li>
                  <span className="font-semibold text-white">Competition #1:</span> City, venue, athlete check‑in, warm‑up, performance, awards.
                </li>
                <li>
                  <span className="font-semibold text-white">Competition #2:</span> Hotel info, travel notes, parent meeting link.
                </li>
              </ul>
              <div className="mt-5">
                <a href="#" className="inline-flex items-center rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold shadow hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-red-400">
                  Add Event Details
                </a>
              </div>
            </div>
            <div className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-6 shadow-lg">
              <h3 className="text-lg font-bold">Travel & Packing</h3>
              <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-zinc-300">
                <li>Airport & flight suggestions</li>
                <li>Hotel room blocks & booking deadlines</li>
                <li>What to pack (uniforms, bow, shoes, warm‑ups)</li>
                <li>Coach & chaperone contacts</li>
              </ul>
              <div className="mt-5">
                <a href="#" className="inline-flex items-center rounded-xl bg-white px-4 py-2 text-sm font-semibold text-zinc-900 shadow hover:bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-300">
                  Upload PDF Packet
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Calendars & Schedules */}
        <section id="calendar" className="scroll-mt-24 pt-12">
          <SectionHeader
            title="Calendars & Schedules"
            subtitle="Practice calendars, blackout dates, and event schedules."
          />
          <div className="grid gap-6 md:grid-cols-3">
            <MiniCalendar title="Practice Calendar" />
            <MiniCalendar title="Competition Calendar" />
            <MiniCalendar title="Gym Closures & Holidays" />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#" className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold shadow hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-red-400">
              Sync with Google/Apple Calendar
            </a>
            <a href="#" className="rounded-xl bg-zinc-800 px-4 py-2 text-sm font-semibold shadow hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-zinc-400">
              Download Monthly PDF
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 bg-zinc-950/80">
        <div className="mx-auto max-w-7xl px-4 py-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm text-zinc-400">
                © {new Date().getFullYear()} Allstar — Member Information Portal
              </p>
              <p className="text-xs text-zinc-500">
                Built with a red, black, silver, gray & white palette.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="#news" className="rounded-lg bg-zinc-900 px-3 py-2 text-xs font-semibold text-white hover:bg-zinc-800">
                News
              </a>
              <a href="#competition" className="rounded-lg bg-zinc-900 px-3 py-2 text-xs font-semibold text-white hover:bg-zinc-800">
                Competition Info
              </a>
              <a href="#calendar" className="rounded-lg bg-zinc-900 px-3 py-2 text-xs font-semibold text-white hover:bg-zinc-800">
                Calendars & Schedules
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ---------- UI Subcomponents ---------- */
function SectionHeader({ title, subtitle }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
          {title}
        </h2>
        <p className="mt-1 text-sm text-zinc-400">{subtitle}</p>
      </div>
      <div className="hidden sm:block rounded-xl bg-gradient-to-r from-zinc-300 to-zinc-500 px-3 py-1 text-xs font-semibold text-zinc-900 shadow-inner">
        Silver accent
      </div>
    </div>
  );
}

function CardGrid({ children }) {
  return <div className="grid gap-6 md:grid-cols-3">{children}</div>;
}

function InfoCard({ tag, title, text, ctaText }) {
  return (
    <article className="group relative overflow-hidden rounded-3xl border border-zinc-800 bg-zinc-900/60 p-6 shadow transition-all hover:-translate-y-0.5 hover:shadow-xl">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-red-600 via-zinc-500 to-red-600" aria-hidden />
      <div className="text-[11px] font-bold uppercase tracking-wide text-red-500">
        {tag}
      </div>
      <h3 className="mt-2 text-lg font-bold text-white">{title}</h3>
      <p className="mt-2 text-sm text-zinc-300">{text}</p>
      <div className="mt-4">
        <a href="#" className="inline-flex items-center rounded-xl bg-white px-3 py-2 text-xs font-semibold text-zinc-900 shadow hover:bg-zinc-100">
          {ctaText}
        </a>
      </div>
    </article>
  );
}

function MiniCalendar({ title }) {
  return (
    <div className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-6 shadow">
      <h3 className="text-lg font-bold">{title}</h3>
      <div className="mt-3 grid grid-cols-7 gap-1 text-center text-xs">
        {["S","M","T","W","T","F","S"].map((d) => (
          <div key={d} className="py-1 text-zinc-400 font-semibold">{d}</div>
        ))}
        {Array.from({ length: 35 }).map((_, i) => (
          <button
            key={i}
            className="aspect-square rounded-md bg-zinc-950/80 text-zinc-300 hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-red-500"
            aria-label={`Calendar day placeholder ${i + 1}`}
          >
            {i + 1 <= 31 ? i + 1 : ""}
          </button>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2 text-[11px] text-zinc-400">
        <span className="rounded bg-zinc-800 px-2 py-1">Practice</span>
        <span className="rounded bg-red-700 px-2 py-1 text-white">Competition</span>
        <span className="rounded bg-zinc-700 px-2 py-1">Closure</span>
      </div>
    </div>
  );
}
