import { Link } from "react-router-dom";
import { Leaf, Truck, ShieldCheck } from "lucide-react";

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-forest-800 text-cream">
      {/* Ambient organic glow, not decoration for decoration's sake — echoes the leaf/harvest motif */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-forest-600/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-wheat-400/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-forest-700/60 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-wheat-300">
            <Leaf size={14} /> Straight from the farm
          </span>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl lg:text-[3.4rem]">
            Fresh from the farm,
            <br />
            <span className="text-wheat-300">delivered to your door.</span>
          </h1>
          <p className="mt-4 max-w-md font-body text-cream/80">
            Dairy, poultry, fish, and meat sourced daily from trusted farms —
            no middlemen, no compromise on freshness.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/category/1"
              className="rounded-full bg-wheat-400 px-6 py-3 text-sm font-semibold text-forest-900 transition hover:bg-wheat-300"
            >
              Shop Now
            </Link>
            <a
              href="#categories"
              className="rounded-full border border-cream/30 px-6 py-3 text-sm font-semibold transition hover:bg-forest-700"
            >
              Browse Categories
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-6 text-sm text-cream/80">
            <div className="flex items-center gap-2">
              <Truck size={18} className="text-wheat-300" /> Same-day delivery
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck size={18} className="text-wheat-300" /> Quality checked
            </div>
          </div>
        </div>

        <div className="relative hidden justify-self-end lg:block">
          <div className="h-72 w-72 rounded-organic bg-forest-700/60 p-2 shadow-card-hover xl:h-80 xl:w-80">
            <img
              src="https://picsum.photos/seed/hero-farm-basket/700/700"
              alt="Fresh farm produce basket"
              className="h-full w-full rounded-organic object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      {/* Soft wave divider into the page body */}
      <svg
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        className="relative block h-10 w-full text-cream"
        aria-hidden="true"
      >
        <path fill="currentColor" d="M0,32 C240,60 480,0 720,16 C960,32 1200,60 1440,24 L1440,60 L0,60 Z" />
      </svg>
    </section>
  );
}
