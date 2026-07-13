import { Link } from "react-router-dom";
import { ChevronLeft, Trash2 } from "lucide-react";
import NavBar from "../components/NavBar";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { items, removeFromCart, totalPrice } = useCart();

  return (
    <>
      <NavBar categories={[]} />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-forest-700 hover:text-forest-900"
        >
          <ChevronLeft size={16} /> Continue Shopping
        </Link>

        <h1 className="mb-6 font-display text-2xl font-semibold text-forest-900 sm:text-3xl">
          Your Cart
        </h1>

        {items.length === 0 ? (
          <p className="rounded-organic bg-forest-50 px-6 py-10 text-center text-sm text-forest-700/70">
            Your cart is empty. Start adding some fresh picks!
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 rounded-organic bg-white p-3 shadow-card"
              >
                <img
                  src={item.product_image}
                  alt={item.product_name}
                  className="h-16 w-16 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <p className="font-display font-semibold text-forest-900">
                    {item.product_name}
                  </p>
                  <p className="text-xs text-bark/60">
                    {item.qty} × ₹{Number(item.price).toFixed(2)} / {item.unit}
                  </p>
                </div>
                <p className="font-semibold text-forest-800">
                  ₹{(item.qty * Number(item.price)).toFixed(2)}
                </p>
                <button
                  onClick={() => removeFromCart(item.id)}
                  aria-label={`Remove ${item.product_name}`}
                  className="rounded-full p-2 text-bark/40 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}

            <div className="mt-4 flex items-center justify-between rounded-organic bg-forest-50 px-5 py-4">
              <span className="font-display text-lg font-semibold text-forest-900">
                Total
              </span>
              <span className="font-display text-xl font-semibold text-forest-800">
                ₹{totalPrice.toFixed(2)}
              </span>
            </div>
          </div>
        )}
      </main>
    </>
  );
}
