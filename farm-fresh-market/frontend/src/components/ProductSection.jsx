import ProductCard from "./ProductCard";
import Loader from "./Loader";
import ErrorMessage from "./ErrorMessage";

export default function ProductSection({
  title,
  eyebrow,
  products,
  loading,
  error,
  onRetry,
  emptyMessage = "No products to show right now.",
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-6">
        {eyebrow && (
          <span className="text-xs font-semibold uppercase tracking-wide text-wheat-600">
            {eyebrow}
          </span>
        )}
        <h2 className="font-display text-2xl font-semibold text-forest-900 sm:text-3xl">
          {title}
        </h2>
      </div>

      {loading && <Loader label="Bringing in fresh picks..." />}
      {!loading && error && <ErrorMessage message={error} onRetry={onRetry} />}
      {!loading && !error && products.length === 0 && (
        <p className="rounded-organic bg-forest-50 px-6 py-10 text-center text-sm text-forest-700/70">
          {emptyMessage}
        </p>
      )}
      {!loading && !error && products.length > 0 && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}
