import { Sprout, Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-10 bg-forest-900 text-cream/80">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-wheat-400 text-forest-900">
              <Sprout size={18} />
            </span>
            <span className="font-display text-lg font-semibold text-cream">
              Farm Fresh Market
            </span>
          </div>
          <p className="mt-3 max-w-xs text-sm">
            Dairy, poultry, fish, and meat — sourced daily from farms we know
            and trust, delivered fresh to your door.
          </p>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wide text-wheat-300">
            Categories
          </h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="/category/1" className="hover:text-cream">Milk & Dairy</a></li>
            <li><a href="/category/4" className="hover:text-cream">Eggs</a></li>
            <li><a href="/category/6" className="hover:text-cream">Sea Fish</a></li>
            <li><a href="/category/10" className="hover:text-cream">Meat</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wide text-wheat-300">
            Company
          </h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="#" className="hover:text-cream">About Us</a></li>
            <li><a href="#" className="hover:text-cream">Delivery Areas</a></li>
            <li><a href="#" className="hover:text-cream">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold uppercase tracking-wide text-wheat-300">
            Stay in touch
          </h4>
          <div className="mt-3 flex gap-3">
            <a href="#" aria-label="Facebook" className="rounded-full border border-cream/20 p-2 hover:bg-forest-800">
              <Facebook size={16} />
            </a>
            <a href="#" aria-label="Instagram" className="rounded-full border border-cream/20 p-2 hover:bg-forest-800">
              <Instagram size={16} />
            </a>
            <a href="#" aria-label="Twitter" className="rounded-full border border-cream/20 p-2 hover:bg-forest-800">
              <Twitter size={16} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-cream/10 py-4 text-center text-xs text-cream/50">
        © {new Date().getFullYear()} Farm Fresh Market. All rights reserved.
      </div>
    </footer>
  );
}
