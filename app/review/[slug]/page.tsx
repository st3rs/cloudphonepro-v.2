"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getProvider, providers } from "../../data/providers";

/* ═══════════════════════════════════════════════
   REVIEW PAGE NAVBAR
   ═══════════════════════════════════════════════ */
function ReviewNavbar({ name, icon, logo, rating, ratingCount, accentBg, slug, affiliateUrl }: {
  name: string; icon: string; logo: string; rating: number; ratingCount: number; accentBg: string; slug: string; affiliateUrl: string;
}) {
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-gray-200 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
            C
          </div>
          <span className="text-lg font-bold tracking-tight text-gray-900">
            CloudPhonePro
          </span>
        </Link>

        {/* Provider badge */}
        <div className="hidden items-center gap-4 md:flex">
          <div className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-1.5">
            <img src={logo} alt={name} className="h-6 w-6 rounded-md" />
            <span className="font-semibold text-gray-900">{name}</span>
            <div className="flex gap-0.5 text-yellow-400 text-xs">
              {"★".repeat(Math.floor(rating))}
              {rating % 1 >= 0.5 ? "★" : ""}
            </div>
            <span className="text-xs text-gray-500">{rating}/5 ({ratingCount})</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <span className="rounded bg-indigo-100 px-2 py-0.5 font-medium text-indigo-700">EN</span>
            <Link href={`/th/review/${slug}`} className="rounded px-2 py-0.5 hover:bg-gray-50">TH</Link>
          </div>
        </div>

        <a
          href={affiliateUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`rounded-lg ${accentBg} px-5 py-2 text-sm font-semibold text-white transition`}
        >
          Visit Provider
        </a>
      </div>
    </nav>
  );
}

/* ═══════════════════════════════════════════════
   HERO
   ═══════════════════════════════════════════════ */
function ReviewHero({ name, icon, logo, tagline, description, priceFrom, os, storage, dataCenters, colorFrom, colorTo, affiliateUrl }: {
  name: string; icon: string; logo: string; tagline: string; description: string;
  priceFrom: string; os: string; storage: string; dataCenters: string;
  colorFrom: string; colorTo: string; affiliateUrl: string;
}) {
  return (
    <section className={`relative overflow-hidden pt-24 pb-16 md:pt-32 md:pb-24`}>
      <div className={`absolute inset-0 bg-gradient-to-br ${colorFrom} ${colorTo} opacity-10`} />
      <div className="pointer-events-none absolute inset-0">
        <div className={`absolute left-1/2 top-1/3 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-gradient-to-r ${colorFrom} ${colorTo} opacity-10 blur-[100px]`} />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <div className="flex items-center gap-4">
              <img src={logo} alt={name} className="h-12 w-12 rounded-xl" />
              <h1 className="text-4xl font-extrabold text-gray-900 md:text-5xl">{name}</h1>
            </div>
            <p className="mt-4 text-xl font-semibold text-gray-700">{tagline}</p>
            <p className="mt-4 text-gray-500 leading-relaxed">{description}</p>
            <p className="mt-4 text-sm text-gray-400">
              Price starts at {priceFrom} / month | Supports {os} | {dataCenters}
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href={affiliateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-indigo-600 px-8 py-3.5 text-center text-sm font-semibold text-white shadow-lg transition hover:bg-indigo-500"
              >
                Start Now
              </a>
              <a
                href="#pricing"
                className="rounded-lg border border-gray-200 px-8 py-3.5 text-center text-sm font-semibold text-gray-400 transition hover:border-gray-300 hover:text-gray-900"
              >
                View Pricing
              </a>
            </div>
          </div>

          {/* Phone mockup placeholder */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="h-[380px] w-[200px] rounded-[2rem] border-2 border-gray-200 bg-gradient-to-b from-white/5 to-white/[0.02] p-3 shadow-2xl">
                <div className="flex h-full w-full flex-col items-center justify-center rounded-[1.5rem] bg-gray-50">
                  <img src={logo} alt={name} className="h-16 w-16 rounded-2xl" />
                  <p className="mt-3 text-sm font-semibold text-gray-900">{name}</p>
                  <p className="mt-1 text-xs text-gray-400">Cloud Phone</p>
                  <div className="mt-6 grid grid-cols-3 gap-2">
                    {["📱", "🎮", "💬", "📷", "🎵", "📊"].map((emoji, i) => (
                      <div key={i} className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-50 text-lg">
                        {emoji}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {/* Floating badge */}
              <div className="absolute -right-4 -top-2 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-bold text-white shadow-lg">
                {priceFrom}/mo
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   PROS & CONS
   ═══════════════════════════════════════════════ */
function ProsCons({ pros, cons }: { pros: string[]; cons: string[] }) {
  return (
    <section className="border-t border-gray-200 py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-center text-3xl font-bold text-gray-900">Pros &amp; Cons</h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {/* Pros */}
          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.04] p-6">
            <h3 className="text-lg font-bold text-emerald-400">Pros</h3>
            <ul className="mt-4 space-y-3">
              {pros.map((pro) => (
                <li key={pro} className="flex items-start gap-3 text-sm text-gray-400">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400 text-xs">✓</span>
                  {pro}
                </li>
              ))}
            </ul>
          </div>

          {/* Cons */}
          <div className="rounded-2xl border border-red-500/20 bg-red-500/[0.04] p-6">
            <h3 className="text-lg font-bold text-red-400">Cons</h3>
            <ul className="mt-4 space-y-3">
              {cons.map((con) => (
                <li key={con} className="flex items-start gap-3 text-sm text-gray-400">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-500/20 text-red-400 text-xs">✗</span>
                  {con}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   MEDIA GALLERY
   ═══════════════════════════════════════════════ */
function MediaGallery({ name }: { name: string }) {
  const screenshots = [
    { label: "Dashboard Interface", icon: "🖥️" },
    { label: "App Performance", icon: "📊" },
    { label: "Multi-Device View", icon: "📱" },
    { label: "Settings Panel", icon: "⚙️" },
    { label: "Game Compatibility", icon: "🎮" },
    { label: "Account Manager", icon: "👤" },
  ];

  return (
    <section className="border-t border-gray-200 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-3xl font-bold text-gray-900">Media Gallery</h2>
        <p className="mt-3 text-center text-gray-500">Screenshots and interface previews of {name}</p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {/* Video placeholder */}
          <div className="relative col-span-full overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 sm:col-span-2 lg:col-span-2 lg:row-span-2">
            <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-white/5 to-white/[0.01]">
              <div className="flex flex-col items-center gap-3">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-100 text-3xl backdrop-blur-sm">
                  ▶
                </div>
                <p className="text-sm text-gray-500">Review video for {name}</p>
              </div>
            </div>
          </div>

          {/* Screenshot cards */}
          {screenshots.slice(0, 4).map((s) => (
            <div
              key={s.label}
              className="flex aspect-[4/3] flex-col items-center justify-center rounded-2xl border border-gray-200 bg-gray-50 p-4 transition hover:border-gray-200"
            >
              <span className="text-3xl">{s.icon}</span>
              <p className="mt-2 text-xs text-gray-400">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   PERFORMANCE ANALYSIS
   ═══════════════════════════════════════════════ */
function PerformanceAnalysis({ performance }: { performance: { latency: number; fps: number; stability: number } }) {
  const metrics = [
    {
      label: "Latency",
      value: performance.latency,
      max: 100,
      desc: performance.latency >= 90 ? "Lightning Fast" : performance.latency >= 80 ? "Very Fast" : "Good",
      color: "bg-blue-500",
    },
    {
      label: "FPS (Frames Per Second)",
      value: performance.fps,
      max: 100,
      desc: performance.fps >= 90 ? "Ultra Smooth" : performance.fps >= 80 ? "Smooth" : "Decent",
      color: "bg-indigo-500",
    },
    {
      label: "Stability",
      value: performance.stability,
      max: 100,
      desc: performance.stability >= 90 ? "Rock Solid" : performance.stability >= 80 ? "Very Stable" : "Stable",
      color: "bg-emerald-500",
    },
  ];

  return (
    <section className="border-t border-gray-200 py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-6">
        <h2 className="text-center text-3xl font-bold text-gray-900">Performance Analysis</h2>

        <div className="mt-10 space-y-8">
          {metrics.map((m) => (
            <div key={m.label}>
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-medium text-gray-400">{m.label}</span>
                <div className="text-right">
                  <span className="text-lg font-bold text-gray-900">{m.value / 10}</span>
                  <span className="text-sm text-gray-400">/10</span>
                </div>
              </div>
              <div className="mt-2 h-3 overflow-hidden rounded-full bg-gray-200">
                <div
                  className={`bar-animate h-full rounded-full ${m.color}`}
                  style={{ width: `${m.value}%` }}
                />
              </div>
              <p className="mt-1 text-right text-xs text-gray-400">
                {m.value}% {m.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   TECH SPECS
   ═══════════════════════════════════════════════ */
function TechSpecs({ os, ram, storage, dataCenters }: {
  os: string; ram: string; storage: string; dataCenters: string;
}) {
  return (
    <section className="border-t border-gray-200 py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-6">
        <h2 className="text-center text-3xl font-bold text-gray-900">Technical Specifications</h2>

        <div className="mt-10 overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="px-6 py-4 text-left font-semibold text-gray-500">OS</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-500">RAM</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-500">Storage</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-500">Data Centers</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="px-6 py-4 text-gray-400">{os}</td>
                <td className="px-6 py-4 text-gray-400">{ram}</td>
                <td className="px-6 py-4 text-gray-400">{storage}</td>
                <td className="px-6 py-4 text-gray-400">{dataCenters}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   PRICING PLANS
   ═══════════════════════════════════════════════ */
function PricingPlans({ pricing, accentBg, affiliateUrl }: {
  affiliateUrl: string;
  pricing: { name: string; price: string; period: string; highlight?: boolean; features: string[] }[];
  accentBg: string;
}) {
  return (
    <section id="pricing" className="border-t border-gray-200 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-3xl font-bold text-gray-900">Pricing Plans</h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {pricing.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border p-7 transition ${
                plan.highlight
                  ? "border-indigo-300 bg-indigo-50 shadow-lg shadow-indigo-500/10"
                  : "border-gray-200 bg-gray-50 hover:border-gray-200"
              }`}
            >
              {plan.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-4 py-1 text-xs font-semibold text-white">
                  Most Popular
                </span>
              )}

              <h3 className="text-center text-sm font-bold uppercase tracking-wider text-gray-500">
                {plan.name}
              </h3>
              <div className="mt-3 text-center">
                <span className="text-4xl font-extrabold text-gray-900">{plan.price}</span>
                <span className="text-gray-500">{plan.period}</span>
              </div>

              <ul className="mt-6 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-gray-400">
                    <span className="text-emerald-400">✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href={affiliateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-7 block w-full rounded-lg py-3 text-center text-sm font-semibold text-white transition ${
                  plan.highlight
                    ? `${accentBg}`
                    : "border border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                }`}
              >
                Buy Now
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   USER REVIEWS
   ═══════════════════════════════════════════════ */
function UserReviews({ reviews }: {
  reviews: { name: string; avatar: string; text: string; rating: number }[];
}) {
  return (
    <section className="border-t border-gray-200 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-center text-3xl font-bold text-gray-900">User Reviews</h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <div
              key={r.name}
              className="rounded-2xl border border-gray-200 bg-gray-50 p-6 transition hover:border-gray-200"
            >
              <div className="flex gap-0.5 text-yellow-400 text-sm">
                {"★".repeat(r.rating)}
                {"★".repeat(5 - r.rating).split("").map((_, i) => (
                  <span key={i} className="text-gray-400">★</span>
                ))}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-gray-500">
                &ldquo;{r.text}&rdquo;
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-600">
                  {r.avatar}
                </div>
                <span className="text-sm font-medium text-gray-400">{r.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   FAQ
   ═══════════════════════════════════════════════ */
function ReviewFAQ({ faqs }: { faqs: { q: string; a: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="border-t border-gray-200 py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="text-center text-3xl font-bold text-gray-900">FAQ</h2>

        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <div
              key={i}
              className="rounded-xl border border-gray-200 bg-gray-50 transition hover:border-gray-200"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between px-6 py-5 text-left"
              >
                <span className="text-sm font-medium text-gray-900">{f.q}</span>
                <svg
                  className={`h-5 w-5 shrink-0 text-gray-500 transition-transform ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === i && (
                <div className="px-6 pb-5 text-sm leading-relaxed text-gray-500">
                  {f.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   REVIEW CTA
   ═══════════════════════════════════════════════ */
function ReviewCTA({ name, colorFrom, colorTo, affiliateUrl }: {
  name: string; colorFrom: string; colorTo: string; affiliateUrl: string;
}) {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className={`overflow-hidden rounded-3xl bg-gradient-to-r ${colorFrom} ${colorTo} p-12 text-center shadow-2xl md:p-16`}>
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Start Using {name} Today
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/80">
            Join thousands of satisfied users. Get started with {name} cloud phone and experience the difference.
          </p>
          <a
            href={affiliateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block rounded-lg bg-white px-8 py-3.5 text-sm font-bold text-gray-900 shadow-lg transition hover:bg-gray-100"
          >
            Visit Provider
          </a>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════
   REVIEW FOOTER
   ═══════════════════════════════════════════════ */
function ReviewFooter() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
              C
            </div>
            <span className="text-lg font-bold text-gray-900">CloudPhonePro</span>
          </Link>

          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Contact"].map((link) => (
              <a key={link} href="#" className="text-sm text-gray-400 transition hover:text-gray-900">
                {link}
              </a>
            ))}
          </div>

          <p className="text-xs text-gray-400">
            &copy; {new Date().getFullYear()} CloudPhonePro
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════
   NOT FOUND
   ═══════════════════════════════════════════════ */
function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="text-4xl font-bold text-gray-900">Provider Not Found</h1>
      <p className="mt-4 text-gray-500">The provider you&apos;re looking for doesn&apos;t exist.</p>
      <Link
        href="/"
        className="mt-8 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
      >
        Back to Home
      </Link>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   PAGE
   ═══════════════════════════════════════════════ */
export default function ReviewPage() {
  const params = useParams();
  const slug = typeof params.slug === "string" ? params.slug : "";
  const provider = getProvider(slug);

  if (!provider) return <NotFound />;

  return (
    <>
      <ReviewNavbar
        name={provider.name}
        icon={provider.icon}
        logo={provider.logo}
        rating={provider.rating}
        ratingCount={provider.ratingCount}
        accentBg={provider.btnBg}
        slug={slug}
        affiliateUrl={provider.affiliateUrl}
      />
      <main>
        <ReviewHero
          name={provider.name}
          icon={provider.icon}
          logo={provider.logo}
          tagline={provider.tagline}
          description={provider.description}
          priceFrom={provider.priceFrom}
          os={provider.os}
          storage={provider.storage}
          dataCenters={provider.dataCenters}
          colorFrom={provider.colorFrom}
          colorTo={provider.colorTo}
          affiliateUrl={provider.affiliateUrl}
        />
        <ProsCons pros={provider.pros} cons={provider.cons} />
        <MediaGallery name={provider.name} />
        <PerformanceAnalysis performance={provider.performance} />
        <TechSpecs
          os={provider.os}
          ram={provider.ram}
          storage={provider.storage}
          dataCenters={provider.dataCenters}
        />
        <PricingPlans pricing={provider.pricing} accentBg={provider.btnBg} affiliateUrl={provider.affiliateUrl} />
        <UserReviews reviews={provider.reviews} />
        <ReviewFAQ faqs={provider.faqs} />
        <ReviewCTA
          name={provider.name}
          colorFrom={provider.colorFrom}
          colorTo={provider.colorTo}
          affiliateUrl={provider.affiliateUrl}
        />
      </main>
      <ReviewFooter />
    </>
  );
}
