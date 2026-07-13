import { Link } from "react-router-dom";
import { ShoppingBasket, Sprout } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { totalItems } = useCart();

  return (
    <header className="w-full bg-forest-800 text-cream">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-wheat-400 text-forest-900">
            <Sprout size={20} strokeWidth={2.2} />
          </span>
          <span className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
            Farm Fresh Market
          </span>
        </Link>

        <div className="hidden items-center gap-6 text-sm font-medium sm:flex">
          <span className="text-cream/80">Farm to door, every morning</span>
        </div>

        <Link
          to="/cart"
          className="relative flex items-center gap-2 rounded-full border border-cream/20 px-4 py-2 text-sm font-semibold transition hover:bg-forest-700"
        >
          <ShoppingBasket size={18} />
          <span className="hidden sm:inline">Cart</span>
          {totalItems > 0 && (
            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-wheat-400 text-xs font-bold text-forest-900">
              {totalItems}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
