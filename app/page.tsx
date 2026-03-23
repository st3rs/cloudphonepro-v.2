"use client";

import { useState } from "react";
import Link from "next/link";
import { providers, bestPicks, comparisonFeatures, AFFILIATE_URL } from "./data/providers";

/* ═══════════════════════════════════════════════
   NAVBAR
   ═══════════════════════════════════════════════ */
function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [
    { label: "Compare", href: "#compare" },
    { label: "Providers", href: "#providers" },
    { label: "Pricing", href: "#pricing" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-gray-200 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
            C
          </div>
          <span className="text-lg font-bold tracking-tight text-gray-900">
            CloudPhonePro
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-sm text-gray-500 transition hover:text-gray-900"
            >
              {l.label}
            </a>
          ))}
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <span className="rounded bg-indigo-100 px-2 py-0.5 font-medium text-indigo-700">EN</span>
            <Link href="/th" className="rounded px-2 py-0.5 hover:bg-gray-50 cursor-pointer">TH</Link>
          </div>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="text-gray-500 md:hidden"
          aria-label="Toggle menu"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-gray-200 bg-white px-6 pb-6 pt-4 md:hidden">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-sm text-gray-500 transition hover:text-gray-900"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

/* ═══════════════════════════════════════════════
   HERO
   ═══════════════════════════════════════════════ */
function Hero() {
  return (
    <section className="hero-gradient relative overflow-hidden pt-32 pb-20 md:pt-44 md:pb-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-indigo-600/15 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-sm text-indigo-600">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
          High-conversion, Premium Websites
        </div>

        <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl md:text-6xl">
          Stop Guessing. Compare &amp; Find{" "}
          <span className="gradient-text">
            the Best Cloud Phone
          </span>{" "}
          in Seconds.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-500">
          10,000+ Users | Updated Weekly | Top Providers Ranked
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={AFFILIATE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full rounded-lg bg-indigo-600 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/15 transition hover:bg-indigo-500 hover:shadow-indigo-500/30 sm:w-auto"
          >
            Compare Now
          </a>
          <a
            href="#picks"
            className="w-full rounded-lg border border-gray-200 px-8 py-3.5 text-sm font-semibold text-gray-400 transition hover:border-gray-300 hover:text-gray-900 sm:w-auto"
          >
            View Gaming Picks
          </a>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   BEST PICKS
   ═══════════════════════════════════════════════ */
function BestPicks() {
  return (
    <section id="picks" className="border-t border-gray-200 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Best Picks</h2>
          <p className="mt-3 text-gray-500">
            High-impact cards to shortcut your Cloud Phone search!
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {bestPicks.map((pick) => (
            <Link
              key={pick.category}
              href={`/review/${pick.slug}`}
              className={`group relative overflow-hidden rounded-2xl border ${pick.border} bg-gradient-to-br ${pick.gradient} p-6 transition hover:scale-[1.02]`}
            >
              <h3 className="text-xl font-bold text-gray-900">{pick.category}</h3>
              <p className="mt-2 text-sm text-gray-400">
                Best For: <span className={`font-semibold ${pick.text}`}>{pick.provider}</span>
              </p>
              <p className="mt-1 text-xs text-gray-500">Why: {pick.reason}</p>
              <div className="mt-5">
                <span className={`inline-block rounded-lg ${pick.badge} px-4 py-2 text-xs font-semibold text-white transition group-hover:opacity-90`}>
                  View Deal
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   WHY USE A CLOUD PHONE
   ═══════════════════════════════════════════════ */
function WhyCloudPhone() {
  const reasons = [
    {
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3" /></svg>
      ),
      title: "No Physical Hardware",
      desc: "Run Android devices in the cloud. No need to buy, charge, or maintain physical phones.",
    },
    {
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5a17.92 17.92 0 01-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" /></svg>
      ),
      title: "Access from Anywhere",
      desc: "Control your cloud phones from any browser, anywhere in the world. No downloads needed.",
    },
    {
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" /></svg>
      ),
      title: "24/7 Always On",
      desc: "Cloud phones run continuously — even when your computer is off. Perfect for automation and farming.",
    },
    {
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" /></svg>
      ),
      title: "Scale on Demand",
      desc: "Spin up new phones instantly. Scale from 1 to 1,000+ devices without hardware investment.",
    },
  ];

  return (
    <section className="border-t border-gray-200 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Why Use a Cloud Phone?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-gray-500">
            Cloud phones remove the need for physical devices, letting you manage virtual Android phones remotely with full control.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r) => (
            <div key={r.title} className="glass-card rounded-2xl p-6 transition">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                {r.icon}
              </div>
              <h3 className="mt-4 text-base font-semibold text-gray-900">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   TOP PROVIDERS
   ═══════════════════════════════════════════════ */
function TopProviders() {
  const topThree = providers.slice(0, 3);

  return (
    <section id="providers" className="border-t border-gray-200 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Top Providers</h2>
          <p className="mt-3 text-gray-500">
            Enhanced cards with high-impact comparison data.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {topThree.map((p, i) => (
            <div
              key={p.slug}
              className={`provider-card rounded-2xl border p-6 transition ${
                i === 1
                  ? "border-emerald-500/40 bg-emerald-500/[0.04] shadow-lg shadow-emerald-500/5"
                  : "border-gray-200 bg-gray-50 hover:border-gray-200"
              }`}
              style={{ "--card-accent": i === 1 ? "#10b981" : "#6366f1" } as React.CSSProperties}
            >
              <div className="flex items-center gap-3">
                <img src={p.logo} alt={p.name} className="h-8 w-8 rounded-lg" />
                <h3 className="text-lg font-bold text-gray-900">{p.name}</h3>
              </div>

              <div className="mt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Pros</p>
                <ul className="mt-2 space-y-1.5">
                  {p.pros.map((pro) => (
                    <li key={pro} className="flex items-start gap-2 text-sm text-gray-400">
                      <span className="mt-1 text-emerald-400">•</span>
                      {pro}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 flex gap-6 border-t border-gray-200 pt-4 text-xs text-gray-500">
                <div>
                  <span className="block font-semibold text-gray-900">RAM</span>
                  {p.ram.split(" / ")[0]}
                </div>
                <div>
                  <span className="block font-semibold text-gray-900">OS</span>
                  {p.os.split(" / ")[0]}
                </div>
              </div>

              <div className="mt-5 flex gap-3">
                <a
                  href={p.affiliateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex-1 rounded-lg py-2.5 text-center text-sm font-semibold text-white transition ${
                    i === 1
                      ? "bg-emerald-600 hover:bg-emerald-500"
                      : "bg-indigo-600 hover:bg-indigo-500"
                  }`}
                >
                  Visit Provider
                </a>
                <Link
                  href={`/review/${p.slug}`}
                  className="flex-1 rounded-lg border border-gray-200 py-2.5 text-center text-sm font-semibold text-gray-400 transition hover:border-gray-300 hover:text-gray-900"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   WHY TRUST
   ═══════════════════════════════════════════════ */
function WhyTrust() {
  const pillars = [
    {
      icon: (
        <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" /></svg>
      ),
      title: "Expert Methodology",
      desc: "Expert reviews conducted by a knowledgeable, competitive, and experienced team of cloud phone specialists.",
      sub: "Gaming Options: Has low latency & high-res broadband servers.",
    },
    {
      icon: (
        <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 14.5M14.25 3.104c.251.023.501.05.75.082M19.8 14.5l-2.547 2.547a3.375 3.375 0 01-2.357.978H9.104a3.375 3.375 0 01-2.357-.978L4.2 14.5m15.6 0l.75.75M4.2 14.5l-.75.75m15.6-3.25h.008v.008h-.008V12zm-12 0h.008v.008H7.8V12z" /></svg>
      ),
      title: "Real-World Testing",
      desc: "Testing done from real-world setups and benchmarks, not synthetic scores or manufacturer claims.",
      sub: "Easy Automation: Certain automation tasks, runnable scripts.",
    },
    {
      icon: (
        <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" /></svg>
      ),
      title: "Independent Rankings",
      desc: "Independent rankings free from provider influence. Rankings are based solely on performance data and user feedback.",
      sub: "Comparison Rankings: Reliable sources, schools, and statistics.",
    },
  ];

  return (
    <section className="border-t border-gray-200 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Why Trust CloudPhonePro?
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-indigo-200 bg-indigo-50 p-6 transition hover:border-indigo-400"
            >
              <div className="text-indigo-600">{p.icon}</div>
              <h3 className="mt-4 text-lg font-bold text-gray-900">{p.title}</h3>
              <p className="mt-2 text-sm text-gray-500">{p.desc}</p>
              <p className="mt-3 text-xs text-gray-400">{p.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   COMPARISON TABLE
   ═══════════════════════════════════════════════ */
function ComparisonTable() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Gaming", "Automation", "Anti-Detect", "Budget"];

  const filtered = filter === "All"
    ? providers
    : providers.filter((p) => p.bestFor === filter);

  return (
    <section id="compare" className="border-t border-gray-200 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Comparison Table</h2>
            <p className="mt-2 text-gray-500">Filter by category to find your ideal provider.</p>
          </div>
          <div className="flex gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  filter === f
                    ? "bg-gray-900 text-white"
                    : "bg-gray-50 text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="px-6 py-4 text-left font-semibold text-gray-500">Name</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-500">Best For</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-500">Storage</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-500">From</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-500">Provider</th>
                <th className="px-6 py-4 text-right font-semibold text-gray-500"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p, i) => (
                <tr key={p.slug} className="comparison-row border-b border-gray-200 last:border-0 transition">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={p.logo} alt={p.name} className="h-7 w-7 rounded-md" />
                      <div>
                        <span className="font-semibold text-gray-900">{p.name}</span>
                        {i === 0 && filter !== "All" && (
                          <span className="ml-2 rounded bg-indigo-100 px-2 py-0.5 text-xs text-indigo-600">
                            Recommended
                          </span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-400">{p.bestFor}</td>
                  <td className="px-6 py-4 text-gray-400">{p.storage.split(" / ")[1] || p.storage.split(" / ")[0]}</td>
                  <td className="px-6 py-4 font-semibold text-gray-900">{p.priceFrom}</td>
                  <td className="px-6 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                      p.bestFor === "Gaming" ? "bg-emerald-500/10 text-emerald-400" :
                      p.bestFor === "Automation" ? "bg-orange-500/10 text-orange-400" :
                      p.bestFor === "Budget" ? "bg-purple-500/10 text-purple-400" :
                      p.bestFor === "Anti-Detect" ? "bg-blue-600/10 text-blue-400" :
                      "bg-cyan-500/10 text-cyan-400"
                    }`}>
                      {p.bestFor}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <a
                      href={p.affiliateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-500"
                    >
                      Visit
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   SECURITY COMPARISON
   ═══════════════════════════════════════════════ */
function SecurityComparison() {
  return (
    <section className="border-t border-gray-200 py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Security Features Comparison
          </h2>
          <p className="mt-3 text-gray-500">
            Cloud Phone Anti-Detect vs Generic Browser Extensions
          </p>
        </div>

        <div className="mt-10 overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full min-w-[500px] text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="px-6 py-4 text-left font-semibold text-gray-500">Features</th>
                <th className="px-6 py-4 text-center font-semibold text-indigo-600">
                  <div className="rounded-t-lg bg-indigo-50 px-4 py-2">
                    Cloud Phone<br />Anti-Detect
                  </div>
                </th>
                <th className="px-6 py-4 text-center font-semibold text-gray-500">
                  Generic Browser<br />Extensions
                </th>
              </tr>
            </thead>
            <tbody>
              {comparisonFeatures.map((f) => (
                <tr key={f.feature} className="comparison-row border-b border-gray-200 last:border-0">
                  <td className="px-6 py-4 text-gray-400">{f.feature}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-emerald-400 text-lg">✓</span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-red-400 text-lg">✗</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   HOW TO CHOOSE + CHOOSE YOUR PATH
   ═══════════════════════════════════════════════ */
function ChooseYourPath() {
  return (
    <section id="pricing" className="border-t border-gray-200 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-2">
          {/* How to Choose */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900">How to Choose</h2>
            <p className="mt-3 text-gray-500">
              Choose the right cloud phone based on your specific needs. Consider these factors:
            </p>

            <div className="mt-8 space-y-4">
              {[
                {
                  title: "For Gaming",
                  desc: "Pick LDCloud — lowest latency, highest FPS, GPU-optimized servers.",
                  color: "border-emerald-500/30 bg-emerald-500/5",
                },
                {
                  title: "For Automation",
                  desc: "Pick Redfinger — 24/7 stability, scripting support, reliable uptime.",
                  color: "border-orange-500/30 bg-orange-500/5",
                },
                {
                  title: "For Multi-Account",
                  desc: "Pick VMOS Cloud — isolated environments, anti-detect features, multiple OS versions.",
                  color: "border-blue-500/30 bg-blue-500/5",
                },
                {
                  title: "For Budget",
                  desc: "Pick UgPhone — lowest cost, simple interface, good for getting started.",
                  color: "border-purple-500/30 bg-purple-500/5",
                },
                {
                  title: "For Anti-Detect",
                  desc: "Pick Multilogin — best fingerprint protection, built-in proxy, social media multi-account.",
                  color: "border-blue-600/30 bg-blue-600/5",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className={`rounded-xl border ${item.color} p-5`}
                >
                  <h3 className="text-sm font-bold text-gray-900">{item.title}</h3>
                  <p className="mt-1 text-sm text-gray-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Choose Your Path */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Choose Your Path</h2>
            <p className="mt-3 text-gray-500">
              Interactive decision flow to find your ideal provider.
            </p>

            <div className="mt-8 space-y-4">
              <Link
                href="/review/redfinger"
                className="block rounded-xl border border-gray-200 bg-gray-50 p-5 transition hover:border-indigo-200 hover:bg-gray-100"
              >
                <p className="font-semibold text-gray-900">Running Ads?</p>
                <p className="mt-1 text-sm text-orange-400">Choose Redfinger →</p>
              </Link>

              <Link
                href="/review/ldcloud"
                className="block rounded-xl border border-gray-200 bg-gray-50 p-5 transition hover:border-indigo-200 hover:bg-gray-100"
              >
                <p className="font-semibold text-gray-900">Mobile Gaming?</p>
                <p className="mt-1 text-sm text-emerald-400">Choose LDCloud →</p>
              </Link>

              <Link
                href="/review/vmos"
                className="block rounded-xl border border-gray-200 bg-gray-50 p-5 transition hover:border-indigo-200 hover:bg-gray-100"
              >
                <p className="font-semibold text-gray-900">Multiple Accounts?</p>
                <p className="mt-1 text-sm text-cyan-400">Choose VMOS Cloud →</p>
              </Link>

              <Link
                href="/review/ugphone"
                className="block rounded-xl border border-gray-200 bg-gray-50 p-5 transition hover:border-indigo-200 hover:bg-gray-100"
              >
                <p className="font-semibold text-gray-900">On a Budget?</p>
                <p className="mt-1 text-sm text-purple-400">Choose UgPhone →</p>
              </Link>

              <Link
                href="/review/multilogin"
                className="block rounded-xl border border-gray-200 bg-gray-50 p-5 transition hover:border-indigo-200 hover:bg-gray-100"
              >
                <p className="font-semibold text-gray-900">Need Anti-Detect?</p>
                <p className="mt-1 text-sm text-blue-400">Choose Multilogin →</p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   FINAL CTA
   ═══════════════════════════════════════════════ */
function FinalCTA() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 to-violet-600 p-12 text-center shadow-2xl shadow-indigo-500/15 md:p-16">
          <p className="text-sm font-medium uppercase tracking-widest text-indigo-200">
            Final CTA
          </p>
          <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
            Find the Right Cloud Phone in Minutes
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-indigo-100">
            Compare providers, read expert reviews, and start using the best cloud phone for your needs today.
          </p>
          <a
            href={AFFILIATE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block rounded-lg bg-white px-8 py-3.5 text-sm font-bold text-indigo-700 shadow-lg transition hover:bg-indigo-50"
          >
            Compare Providers Now
          </a>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════════════ */
function Footer() {
  const quickLinks = [
    "Comparisons",
    "Cloud Phones",
    "Gaming Picks",
    "Tutorials",
    "Recommendations",
  ];

  return (
    <footer id="contact" className="border-t border-gray-200 bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
                C
              </div>
              <span className="text-lg font-bold text-gray-900">CloudPhonePro</span>
            </div>
            <p className="mt-3 text-sm text-gray-400">
              Compare cloud phone providers, read expert reviews, and find the best solution for your needs.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-500">
              Comparison Quick Links
            </h4>
            <ul className="mt-4 space-y-2">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm text-gray-400 transition hover:text-gray-900">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Trustpilot */}
          <div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-gray-900">Trustpilot</span>
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className="star-filled text-lg">★</span>
                ))}
              </div>
            </div>
            <p className="mt-2 text-sm text-gray-400">Excellent at 306 reviews</p>

            <div className="mt-6 flex gap-4">
              {["Terms", "Privacy", "Contact"].map((link) => (
                <a key={link} href="#" className="text-sm text-gray-400 transition hover:text-gray-900">
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-200 pt-8 text-center text-xs text-gray-400">
          &copy; {new Date().getFullYear()} CloudPhonePro. All rights reserved. &middot; Powered by Team
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════════ */
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BestPicks />
        <WhyCloudPhone />
        <TopProviders />
        <WhyTrust />
        <ComparisonTable />
        <SecurityComparison />
        <ChooseYourPath />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
