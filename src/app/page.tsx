import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nimbus — Premium E-Commerce",
  description:
    "Discover curated electronics, footwear, wearables and lifestyle essentials. Fast shipping, easy returns, loved by 50,000+ customers.",
};

/* ─── Static data ─────────────────────────────────────── */

const MARQUEE_ITEMS = [
  "Free Shipping Over $75",
  "⭐ 4.9 / 5 Average Rating",
  "50,000+ Happy Customers",
  "30-Day Easy Returns",
  "256-bit Secure Checkout",
  "New Arrivals Every Week",
  "Free Shipping Over $75",
  "⭐ 4.9 / 5 Average Rating",
  "50,000+ Happy Customers",
  "30-Day Easy Returns",
  "256-bit Secure Checkout",
  "New Arrivals Every Week",
];

const CATEGORIES = [
  {
    id: "electronics",
    label: "Electronics",
    emoji: "💻",
    href: "/shop?category=Electronics",
    description: "Laptops, headphones, smart devices & more",
    gradient: "from-indigo-600 to-violet-700",
    bg: "from-indigo-50 to-violet-100 dark:from-indigo-950/60 dark:to-violet-950/60",
    accent: "text-indigo-600 dark:text-indigo-300",
  },
  {
    id: "footwear",
    label: "Footwear",
    emoji: "👟",
    href: "/shop?category=Footwear",
    description: "Sneakers, runners & lifestyle kicks",
    gradient: "from-rose-500 to-orange-500",
    bg: "from-rose-50 to-orange-100 dark:from-rose-950/60 dark:to-orange-950/60",
    accent: "text-rose-600 dark:text-rose-300",
  },
  {
    id: "wearables",
    label: "Wearables",
    emoji: "⌚",
    href: "/shop?category=Wearables",
    description: "Smartwatches, fitness bands & trackers",
    gradient: "from-emerald-500 to-teal-600",
    bg: "from-emerald-50 to-teal-100 dark:from-emerald-950/60 dark:to-teal-950/60",
    accent: "text-emerald-600 dark:text-emerald-300",
  },
  {
    id: "accessories",
    label: "Accessories",
    emoji: "🎒",
    href: "/shop?category=Accessories",
    description: "Bags, cases, cables & everyday carry",
    gradient: "from-amber-500 to-yellow-400",
    bg: "from-amber-50 to-yellow-100 dark:from-amber-950/60 dark:to-yellow-950/60",
    accent: "text-amber-600 dark:text-amber-300",
  },
  {
    id: "audio",
    label: "Audio",
    emoji: "🎧",
    href: "/shop?category=Audio",
    description: "Headphones, earbuds & speakers",
    gradient: "from-fuchsia-500 to-pink-600",
    bg: "from-fuchsia-50 to-pink-100 dark:from-fuchsia-950/60 dark:to-pink-950/60",
    accent: "text-fuchsia-600 dark:text-fuchsia-300",
  },
  {
    id: "lifestyle",
    label: "Lifestyle",
    emoji: "✨",
    href: "/shop",
    description: "Curated picks for modern living",
    gradient: "from-sky-500 to-blue-600",
    bg: "from-sky-50 to-blue-100 dark:from-sky-950/60 dark:to-blue-950/60",
    accent: "text-sky-600 dark:text-sky-300",
  },
];

const PILLARS = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-7 w-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.847a4.5 4.5 0 003.09 3.09L15.75 12l-2.847.813a4.5 4.5 0 00-3.09 3.09z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z" />
      </svg>
    ),
    title: "Premium Curation",
    body: "Every product earns its place. Our team hand-tests and vets each item against strict quality, durability, and value standards before it ever hits the shelf.",
    color: "from-indigo-500 to-violet-600",
    bg: "from-indigo-50 to-violet-50 dark:from-indigo-950/40 dark:to-violet-950/40",
    border: "border-indigo-100 dark:border-indigo-800/40",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-7 w-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    title: "Lightning Delivery",
    body: "Same-day dispatch on orders before 2 PM. Track your package in real time and get free shipping on every order over $75 — no codes needed.",
    color: "from-amber-400 to-orange-500",
    bg: "from-amber-50 to-orange-50 dark:from-amber-950/40 dark:to-orange-950/40",
    border: "border-amber-100 dark:border-amber-800/40",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-7 w-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
    title: "Worry-Free Returns",
    body: "Changed your mind? No problem. Return anything within 30 days — no questions asked, no restocking fees, full refund guaranteed straight to your original payment method.",
    color: "from-emerald-500 to-teal-600",
    bg: "from-emerald-50 to-teal-50 dark:from-emerald-950/40 dark:to-teal-950/40",
    border: "border-emerald-100 dark:border-emerald-800/40",
  },
];

const TESTIMONIALS = [
  {
    name: "Sarah M.",
    role: "Verified Buyer",
    avatar: "SM",
    avatarColor: "from-indigo-400 to-violet-500",
    rating: 5,
    quote:
      "Ordered noise-cancelling headphones on Tuesday, had them Wednesday morning. The quality is insane for the price — genuinely one of the best purchases I've made this year.",
    product: "Pro Wireless Headphones",
  },
  {
    name: "James R.",
    role: "Verified Buyer",
    avatar: "JR",
    avatarColor: "from-rose-400 to-pink-500",
    rating: 5,
    quote:
      "The return process was shockingly smooth. I clicked one button, they emailed me a label within minutes and the refund was back in my account in two days. Zero stress.",
    product: "Running Shoes",
  },
  {
    name: "Priya K.",
    role: "Verified Buyer",
    avatar: "PK",
    avatarColor: "from-emerald-400 to-teal-500",
    rating: 5,
    quote:
      "I've been shopping here for eight months and every single order has been exactly what the photos showed — no surprises, no disappointments. Nimbus is my go-to from now on.",
    product: "Smartwatch Series X",
  },
];

/* ─── Star rating helper ──────────────────────────────── */
function Stars({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          fill={i < count ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth={i < count ? 0 : 1.5}
          className={`h-4 w-4 ${i < count ? "text-amber-400" : "text-slate-300 dark:text-slate-600"}`}
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

/* ─── Page ────────────────────────────────────────────── */
export default function LandingPage() {
  return (
    <main className="overflow-x-hidden">
      {/* ══════════════════════════════════════════════════════
          SECTION 1 — Cinematic Hero
      ══════════════════════════════════════════════════════ */}
      <section
        id="hero"
        className="relative flex min-h-[92vh] flex-col items-center justify-center overflow-hidden px-4 py-20 text-center"
      >
        {/* Animated mesh background */}
        <div
          aria-hidden
          className="animate-gradient absolute inset-0 -z-10 bg-gradient-to-br from-slate-50 via-indigo-50 to-fuchsia-50 dark:from-slate-950 dark:via-indigo-950 dark:to-fuchsia-950"
        />

        {/* Decorative orbs */}
        <div aria-hidden className="absolute left-1/4 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-indigo-400/20 blur-3xl dark:bg-indigo-500/15" />
        <div aria-hidden className="absolute right-1/4 bottom-20 h-72 w-72 translate-x-1/2 rounded-full bg-fuchsia-400/20 blur-3xl dark:bg-fuchsia-500/15" />
        <div aria-hidden className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-300/10 blur-3xl dark:bg-violet-600/10" />

        {/* Badge */}
        <div className="animate-fade-in-up stagger-1 mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-indigo-600 shadow-sm backdrop-blur dark:border-indigo-500/30 dark:bg-indigo-950/50 dark:text-indigo-300">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse-ring" />
          Summer 2026 Collection — Now Live
        </div>

        {/* Headline */}
        <h1 className="animate-fade-in-up stagger-2 mx-auto max-w-4xl text-balance text-5xl font-black tracking-tight text-slate-900 sm:text-7xl dark:text-white">
          Shop smarter.{" "}
          <span className="animate-gradient bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-violet-500 bg-clip-text text-transparent">
            Live better.
          </span>
        </h1>

        {/* Subtext */}
        <p className="animate-fade-in-up stagger-3 mx-auto mt-6 max-w-xl text-balance text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          Nimbus is your destination for premium electronics, footwear, wearables, and lifestyle essentials — curated, quality-tested, and delivered fast.
        </p>

        {/* CTA buttons */}
        <div className="animate-fade-in-up stagger-4 mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            id="hero-shop-cta"
            href="/home"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/40 hover:-translate-y-0.5"
          >
            <span className="relative z-10 flex items-center gap-2">
              Explore the Store
              <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1">
                <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd" />
              </svg>
            </span>
            {/* Shimmer overlay */}
            <span className="animate-shimmer absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          </Link>

          <Link
            id="hero-categories-cta"
            href="/shop"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-8 py-4 text-sm font-bold text-slate-700 shadow-sm backdrop-blur transition-all duration-300 hover:border-indigo-300 hover:text-indigo-600 hover:-translate-y-0.5 hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-indigo-500 dark:hover:text-indigo-300"
          >
            Browse All Products
          </Link>
        </div>

        {/* Social proof mini bar */}
        <div className="animate-fade-in-up stagger-5 mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1.5">
            <Stars count={5} />
            <span className="font-semibold text-slate-700 dark:text-slate-300">4.9</span> from 12,000+ reviews
          </span>
          <span className="hidden h-4 w-px bg-slate-200 dark:bg-slate-700 sm:block" />
          <span>🚚 Free shipping on orders $75+</span>
          <span className="hidden h-4 w-px bg-slate-200 dark:bg-slate-700 sm:block" />
          <span>🔒 Secure & encrypted checkout</span>
        </div>

        {/* Floating product emoji cards */}
        <div aria-hidden className="pointer-events-none absolute -right-4 top-28 hidden animate-float lg:block">
          <div className="glass-panel flex items-center gap-3 rounded-2xl px-5 py-4 shadow-xl">
            <span className="text-3xl">💻</span>
            <div>
              <p className="text-xs font-semibold text-slate-800 dark:text-white">Pro Laptop X1</p>
              <p className="text-xs text-indigo-500">$1,299 · In stock</p>
            </div>
          </div>
        </div>
        <div aria-hidden className="pointer-events-none absolute -left-4 bottom-32 hidden animate-float lg:block" style={{ animationDelay: "2s" }}>
          <div className="glass-panel flex items-center gap-3 rounded-2xl px-5 py-4 shadow-xl">
            <span className="text-3xl">⌚</span>
            <div>
              <p className="text-xs font-semibold text-slate-800 dark:text-white">Smartwatch Ultra</p>
              <p className="text-xs text-emerald-500">$349 · ⭐ 4.9</p>
            </div>
          </div>
        </div>
        <div aria-hidden className="pointer-events-none absolute right-8 bottom-40 hidden animate-float lg:block" style={{ animationDelay: "3.5s" }}>
          <div className="glass-panel flex items-center gap-3 rounded-2xl px-4 py-3 shadow-xl">
            <span className="text-2xl">👟</span>
            <div>
              <p className="text-xs font-semibold text-slate-800 dark:text-white">Air Runner V3</p>
              <p className="text-xs text-rose-500">$189 · Sale</p>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="animate-fade-in-up stagger-8 absolute bottom-8 flex flex-col items-center gap-1 text-slate-400">
          <span className="text-xs tracking-wider uppercase">Scroll to explore</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5 animate-bounce">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          SECTION 2 — Trust Marquee
      ══════════════════════════════════════════════════════ */}
      <section aria-label="Trust signals" className="border-y border-black/5 bg-white/60 py-3 dark:border-white/10 dark:bg-white/[0.03]">
        <div className="overflow-hidden">
          <div className="animate-marquee flex w-max gap-0">
            {MARQUEE_ITEMS.map((item, i) => (
              <span
                key={i}
                className="flex shrink-0 items-center gap-3 px-8 text-sm font-medium text-slate-500 dark:text-slate-400"
              >
                <span className="inline-block h-1 w-1 rounded-full bg-indigo-400" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          SECTION 3 — Category Showcase
      ══════════════════════════════════════════════════════ */}
      <section id="categories" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <span className="animate-fade-in-up inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300">
            Browse by Category
          </span>
          <h2 className="animate-fade-in-up stagger-1 mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Everything you need, in one place
          </h2>
          <p className="animate-fade-in-up stagger-2 mx-auto mt-3 max-w-lg text-slate-500 dark:text-slate-400">
            From cutting-edge tech to everyday essentials — find it all in our carefully curated collections.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-5 lg:grid-cols-3">
          {CATEGORIES.map((cat, i) => (
            <Link
              key={cat.id}
              id={`category-${cat.id}`}
              href={cat.href}
              className={`animate-fade-in-up stagger-${i + 1} group relative flex flex-col overflow-hidden rounded-3xl border bg-gradient-to-br ${cat.bg} border-black/5 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl dark:border-white/10`}
            >
              {/* Icon orb */}
              <span
                className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${cat.gradient} text-2xl shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
              >
                {cat.emoji}
              </span>
              <h3 className={`text-lg font-bold ${cat.accent}`}>{cat.label}</h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{cat.description}</p>
              <span className="mt-4 flex items-center gap-1 text-xs font-semibold text-slate-400 transition-colors duration-300 group-hover:text-slate-700 dark:group-hover:text-slate-200">
                Shop now
                <svg viewBox="0 0 16 16" fill="currentColor" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1">
                  <path fillRule="evenodd" d="M1 8a.5.5 0 01.5-.5h11.793l-3.147-3.146a.5.5 0 01.708-.708l4 4a.5.5 0 010 .708l-4 4a.5.5 0 01-.708-.708L13.293 8.5H1.5A.5.5 0 011 8z" clipRule="evenodd" />
                </svg>
              </span>
              {/* Corner shimmer on hover */}
              <div className={`absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br ${cat.gradient} opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-20`} />
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:border-indigo-300 hover:text-indigo-600 hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:border-indigo-500 dark:hover:text-indigo-300"
          >
            View All Products
            <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
              <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd" />
            </svg>
          </Link>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          SECTION 4 — Feature Pillars
      ══════════════════════════════════════════════════════ */}
      <section className="relative overflow-hidden py-24">
        {/* Background */}
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900" />
        <div aria-hidden className="absolute left-0 top-0 h-72 w-72 rounded-full bg-indigo-600/20 blur-3xl" />
        <div aria-hidden className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-fuchsia-600/20 blur-3xl" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <span className="inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-indigo-300">
              Why Nimbus?
            </span>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
              Built for people who care
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-slate-400">
              We don&apos;t just sell products — we build an experience you&apos;ll come back to.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {PILLARS.map((p, i) => (
              <div
                key={p.title}
                className={`animate-fade-in-up stagger-${i + 1} group relative overflow-hidden rounded-3xl border ${p.border} bg-gradient-to-br ${p.bg} p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl`}
              >
                {/* Icon */}
                <div className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${p.color} text-white shadow-lg transition-transform duration-300 group-hover:scale-110`}>
                  {p.icon}
                </div>
                <h3 className="mb-3 text-xl font-bold text-white">{p.title}</h3>
                <p className="text-sm leading-relaxed text-slate-400">{p.body}</p>
                {/* Decorative orb */}
                <div className={`absolute -bottom-6 -right-6 h-24 w-24 rounded-full bg-gradient-to-br ${p.color} opacity-10 blur-xl transition-opacity duration-500 group-hover:opacity-20`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          SECTION 5 — Testimonials
      ══════════════════════════════════════════════════════ */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="mb-14 text-center">
          <span className="inline-block rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-600 dark:bg-amber-500/10 dark:text-amber-300">
            Customer Love
          </span>
          <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Real people. Real results.
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-slate-500 dark:text-slate-400">
            Join 50,000+ customers who&apos;ve made Nimbus their go-to shop.
          </p>
        </div>

        {/* Overall rating strip */}
        <div className="mb-10 flex flex-wrap items-center justify-center gap-8 rounded-3xl border border-black/5 bg-white/70 px-8 py-5 shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
          <div className="flex flex-col items-center">
            <span className="text-4xl font-black text-slate-900 dark:text-white">4.9</span>
            <Stars count={5} />
            <span className="mt-1 text-xs text-slate-500">Overall rating</span>
          </div>
          <div className="hidden h-10 w-px bg-slate-200 dark:bg-slate-700 sm:block" />
          <div className="flex flex-col items-center">
            <span className="text-4xl font-black text-slate-900 dark:text-white">98%</span>
            <span className="text-xs text-slate-500">Would recommend</span>
          </div>
          <div className="hidden h-10 w-px bg-slate-200 dark:bg-slate-700 sm:block" />
          <div className="flex flex-col items-center">
            <span className="text-4xl font-black text-slate-900 dark:text-white">50K+</span>
            <span className="text-xs text-slate-500">Happy customers</span>
          </div>
          <div className="hidden h-10 w-px bg-slate-200 dark:bg-slate-700 sm:block" />
          <div className="flex flex-col items-center">
            <span className="text-4xl font-black text-slate-900 dark:text-white">12K+</span>
            <span className="text-xs text-slate-500">Verified reviews</span>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={t.name}
              className={`animate-fade-in-up stagger-${i + 1} flex flex-col gap-4 rounded-3xl border border-black/5 bg-white/70 p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.04]`}
            >
              {/* Quote mark */}
              <svg viewBox="0 0 32 32" fill="currentColor" className="h-6 w-6 text-indigo-300 dark:text-indigo-600" aria-hidden>
                <path d="M10 8C6.686 8 4 10.686 4 14v10h10V14H7c0-1.654 1.346-3 3-3V8zm14 0c-3.314 0-6 2.686-6 6v10h10V14h-7c0-1.654 1.346-3 3-3V8z" />
              </svg>
              <p className="flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">&ldquo;{t.quote}&rdquo;</p>
              <Stars count={t.rating} />
              <div className="flex items-center gap-3 border-t border-black/5 pt-4 dark:border-white/10">
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${t.avatarColor} text-sm font-bold text-white`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{t.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{t.role} · {t.product}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          SECTION 6 — Final CTA Banner
      ══════════════════════════════════════════════════════ */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 px-8 py-16 text-center shadow-2xl">
          {/* Decorative blobs */}
          <div aria-hidden className="absolute -left-12 -top-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
          <div aria-hidden className="absolute -bottom-12 -right-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
          <div aria-hidden className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-3xl" />

          <span className="relative inline-block rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white/80">
            Limited Time Offer
          </span>
          <h2 className="relative mt-4 text-3xl font-black text-white sm:text-5xl">
            15% off your first order
          </h2>
          <p className="relative mx-auto mt-3 max-w-md text-base text-indigo-100">
            Use code{" "}
            <span className="rounded-lg bg-white/20 px-2 py-0.5 font-mono font-bold text-white tracking-wider">
              WELCOME15
            </span>{" "}
            at checkout. No minimum spend required.
          </p>
          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              id="cta-start-shopping"
              href="/home"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white px-8 py-4 text-sm font-bold text-indigo-700 shadow-lg shadow-indigo-900/30 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
            >
              <span className="relative z-10 flex items-center gap-2">
                Start Shopping Now
                <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1">
                  <path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd" />
                </svg>
              </span>
              <span className="animate-shimmer absolute inset-0 bg-gradient-to-r from-transparent via-indigo-100/50 to-transparent" />
            </Link>
            <Link
              id="cta-browse-shop"
              href="/shop"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-8 py-4 text-sm font-bold text-white transition-all duration-300 hover:border-white/60 hover:bg-white/10 hover:-translate-y-0.5"
            >
              Browse Categories
            </Link>
          </div>

          {/* Floating trust micro-badges */}
          <div className="relative mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-indigo-100">
            <span className="flex items-center gap-1.5">✓ Free returns</span>
            <span className="flex items-center gap-1.5">✓ Fast delivery</span>
            <span className="flex items-center gap-1.5">✓ Secure checkout</span>
            <span className="flex items-center gap-1.5">✓ No spam, ever</span>
          </div>
        </div>
      </section>
    </main>
  );
}
